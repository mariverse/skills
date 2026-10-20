/** Offline normalization of one result.searchResult.productRecordList entry. */
const ATTACHMENT_BASE = 'https://atta.szlcsc.com/';
// One token grammar for both filename extraction and structured comparison.
const DIELECTRIC_TOKEN = '(?:[XYZ][0-9][A-Z]|C[0O]G|NP[0O])';
const DIELECTRIC_VALUE = new RegExp(`^${DIELECTRIC_TOKEN}$`);
const DIELECTRIC_FILENAME = new RegExp(`(?<![a-z0-9])${DIELECTRIC_TOKEN}(?![a-z0-9])`, 'gi');
// Preserve original tokens in evidence; reconcile O/0 spellings for comparison.
const dielectricKey = value => value.replace(/^COG$/, 'C0G').replace(/^NPO$/, 'NP0');

const isRecord = value => value !== null && typeof value === 'object' && !Array.isArray(value);
const stringOrNull = value => typeof value === 'string' && value.trim() ? value : null;
const unhighlight = value => typeof value === 'string'
  ? value.replace(/<\/?span\b[^>]*>/gi, '') : value;

function productId(value) {
  if (typeof value === 'number') return Number.isSafeInteger(value) && value > 0 ? String(value) : null;
  return typeof value === 'string' && /^[1-9]\d*$/.test(value) ? value : null;
}

function stockNumber(value) {
  if (typeof value === 'string' && /^\d+$/.test(value)) value = Number(value);
  return Number.isSafeInteger(value) && value >= 0 ? value : null;
}

// Accept web URLs only. Never let the URL parser repair control characters,
// backslashes, credentials, or malformed scheme/authority separators for us.
function attachmentUrl(value) {
  if (typeof value !== 'string' || /[\u0000-\u001f\u007f\\]/.test(value)) return null;
  const input = value.trim();
  if (!input || /^[?#]/.test(input) || /^\/{3}/.test(input)) return null;
  const hasScheme = /^[a-z][a-z\d+.-]*:/i.test(input);
  if (hasScheme && !/^https?:\/\/[^/]/i.test(input)) return null;
  try {
    const url = new URL(input, ATTACHMENT_BASE);
    if (!['https:', 'http:'].includes(url.protocol) || !url.hostname || url.username || url.password) return null;
    return url.href;
  } catch {
    return null;
  }
}

function documents(product) {
  const result = { datasheets: [], certificates: [], other_documents: [] };
  const groups = Array.isArray(product.fileTypeVOList) ? product.fileTypeVOList : [];
  groups.forEach((group, groupIndex) => {
    if (!isRecord(group) || !Array.isArray(group.detailVOList)) return;
    const target = group.fileType === 'pdf_property' ? result.datasheets
      : group.fileType === 'certification_data_property' ? result.certificates
        : result.other_documents;
    group.detailVOList.forEach((file, fileIndex) => {
      if (!isRecord(file)) return;
      const fileUrl = attachmentUrl(file.fileUrl);
      target.push({
        fileName: typeof file.fileName === 'string' ? file.fileName : null,
        fileUrl,
        raw_file_url: typeof file.fileUrl === 'string' ? file.fileUrl : null,
        url_status: fileUrl !== null ? 'accepted'
          : file.fileUrl == null || file.fileUrl === '' ? 'missing' : 'rejected',
        file_type: stringOrNull(group.fileType),
        evidence_path: `/productVO/fileTypeVOList/${groupIndex}/detailVOList/${fileIndex}`,
      });
    });
  });
  return result;
}

function filenameSignals(certificates, parameters) {
  const evidence = certificates.flatMap(file => {
    // ASCII boundaries allow Chinese labels and underscores, but exclude MPN
    // substrings such as CSA0603X7R104K500JT. Only inspect certificate filenames.
    const values = [...new Set(Array.from(
      (file.fileName ?? '').matchAll(DIELECTRIC_FILENAME),
      match => match[0].toUpperCase(),
    ))];
    return values.length ? [{
      source: 'filename', filename: file.fileName,
      evidence_path: `${file.evidence_path}/fileName`, values,
    }] : [];
  });
  const values = [...new Set(evidence.flatMap(item => item.values))];
  const structuredValue = stringOrNull(parameters?.['温度系数']);
  const comparableValue = structuredValue?.trim().toUpperCase();
  const canCompare = DIELECTRIC_VALUE.test(comparableValue ?? '');
  const comparableFilenameValues = new Set(values.map(dielectricKey));
  const ambiguous = comparableFilenameValues.size > 1;
  // Compare the filename signal SET with the structured value. Series files
  // may cover multiple dielectrics, including across separate certificates.
  // Family ambiguity alone is not an actual conflict. A conflict requires a
  // comparable structured value that the entire filename set excludes.
  const fastScreenSupported = canCompare && evidence.length > 0
    ? comparableFilenameValues.has(dielectricKey(comparableValue)) : null;
  const parameterConflict = fastScreenSupported === null ? null : !fastScreenSupported;
  return {
    source: 'filename', usage: 'screening_only', values, evidence,
    structured_source: 'structured',
    structured_value: structuredValue,
    structured_evidence_path: structuredValue === null ? null : '/paramLinkedMap/温度系数',
    ambiguous,
    family_ambiguity: ambiguous,
    fast_screen_supported: fastScreenSupported,
    fast_screen_status: fastScreenSupported === null ? 'unknown'
      : fastScreenSupported ? 'supported' : 'conflict',
    fast_screen_sources: [
      ...(evidence.length > 0 ? ['filename'] : []),
      ...(canCompare ? ['structured'] : []),
    ],
    parameter_conflict: parameterConflict,
    conflict: parameterConflict === true,
    conflict_reasons: [
      ...(parameterConflict === true ? ['structured_parameter_mismatch'] : []),
    ],
  };
}

/**
 * Normalize a single raw productRecordList row without I/O or input mutation.
 * Missing scalar facts are null; missing document lists are empty arrays.
 * `parameters_raw` preserves paramLinkedMap verbatim; `parameters` removes span
 * highlighting from its string values. Evidence paths are JSON pointers relative
 * to the input row (prepend the row's pointer in the response when integrating).
 *
 * `datasheets` means the catalog's pdf_property bucket, not verified manufacturer
 * authorship, exact-part applicability, or latest revision. All documents remain
 * in source order. Filename signals never populate product parameters or specs.
 * Extraction and comparison share a token grammar ([XYZ][0-9][A-Z], C0G/COG,
 * NP0/NPO), reconciling O/0 spellings without changing filename evidence.
 * `family_ambiguity`/`ambiguous` means multiple filename dielectrics; `conflict`
 * means actual incompatibility with the structured value at this screening
 * level. `fast_screen_supported` is true/false when both sources are comparable,
 * otherwise null (status 'unknown'), even if filenames are ambiguous. A true
 * result uses existing filename/structured evidence and needs no repeated
 * download for this screening point; it does not verify other specs or revision.
 * Rejected URLs remain only in raw_file_url for audit; use fileUrl for links.
 */
export function normalizeProductRecord(row) {
  const record = isRecord(row) ? row : {};
  const product = isRecord(record.productVO) ? record.productVO : {};
  const id = productId(product.productId);
  const parametersRaw = isRecord(record.paramLinkedMap) ? structuredClone(record.paramLinkedMap) : null;
  const parameters = parametersRaw === null ? null : Object.fromEntries(
    Object.entries(structuredClone(parametersRaw)).map(([key, value]) => [key, unhighlight(value)]),
  );
  const files = documents(product);
  return {
    product_id: id,
    c_number: stringOrNull(product.productCode),
    mpn: stringOrNull(product.productModel),
    name: stringOrNull(product.productName),
    brand: stringOrNull(product.productGradePlateName),
    brand_id: productId(product.productGradePlateId),
    package: stringOrNull(product.encapsulationModel),
    stock: stockNumber(product.stockNumber),
    stock_evidence_path: '/productVO/stockNumber',
    detail_url: id === null ? null : `https://item.szlcsc.com/${id}.html`,
    parameters,
    parameters_raw: parametersRaw,
    parameters_evidence_path: parametersRaw === null ? null : '/paramLinkedMap',
    ...files,
    dielectric_filename_signal: filenameSignals(files.certificates, parameters),
  };
}
