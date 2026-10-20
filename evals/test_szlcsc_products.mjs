import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizeProductRecord } from '../scripts/szlcsc-products.mjs';

// Minimal verbatim projection of result.searchResult.productRecordList[0] in
// work/component-tests-2026-10-19/A_mlcc_0603_100nf.raw.json (2026-10-19).
// Kept inline so these offline tests do not depend on an external workspace path.
const fixture = {
  productVO: {
    productId: '3517029', productCode: 'C3012381', productModel: 'CSA0603X7R104K500JT',
    productName: '100nF ±10% 50V', productGradePlateId: '13390', productGradePlateName: 'HRE(芯声)',
    encapsulationModel: '0603', stockNumber: 301572, validStockNumber: 3015,
    fileTypeVOList: [
      { fileType: 'pdf_property', detailVOList: [
        { fileName: 'wj25580', fileUrl: '/upload/public/pdf/source/20220607/C4C6D1A5A6288D1A6A927211CD87897A.pdf', linkAddress: null },
      ] },
      { fileType: 'certification_data_property', detailVOList: [
        { fileName: 'MLCC X7R_X7S系列_RoHS认证@@HF(无卤素)认证(中文版)_HRE(芯声).pdf', fileUrl: '/upload/public/pdf/source/20250714/90D26F655BD63F35A35A6889DCC10759.pdf', linkAddress: null },
        { fileName: '多层陶瓷电容器X7R/X7S_REACH认证(英文版)_HRE(芯声).pdf', fileUrl: '/upload/public/pdf/source/20250714/248AF68A8DE15E201285A5630A3C3E95.pdf', linkAddress: null },
      ] },
    ],
  },
  paramLinkedMap: {
    容值: "<SPAN CLASS='LUCENE_HIGHLIGHT_CLASS'>100nF</SPAN>",
    精度: '±10%', 额定电压: '50V', 温度系数: 'X7R',
  },
  totalStockNumber: 301500, smtStockNumber: 301572,
};

function withFiles(files, fileType = 'certification_data_property', parameters) {
  return { productVO: { fileTypeVOList: [{ fileType, detailVOList: files }] }, paramLinkedMap: parameters };
}

test('real row: identity, domestic productId URL, exact stock source and structured parameters', () => {
  const result = normalizeProductRecord(fixture);
  assert.equal(result.product_id, '3517029');
  assert.equal(result.c_number, 'C3012381');
  assert.equal(result.detail_url, 'https://item.szlcsc.com/3517029.html');
  assert.equal(result.mpn, 'CSA0603X7R104K500JT');
  assert.equal(result.name, '100nF ±10% 50V');
  assert.equal(result.brand, 'HRE(芯声)');
  assert.equal(result.brand_id, '13390');
  assert.equal(result.package, '0603');
  assert.equal(result.stock, 301572);
  assert.deepEqual(result.parameters, { 容值: '100nF', 精度: '±10%', 额定电压: '50V', 温度系数: 'X7R' });
  assert.deepEqual(result.parameters_raw, fixture.paramLinkedMap);
  assert.equal(result.parameters_evidence_path, '/paramLinkedMap');
});

test('real hosted files: preserve filename, source index, all documents and source order', () => {
  const result = normalizeProductRecord(fixture);
  assert.equal(result.datasheets.length, 1);
  assert.equal(result.certificates.length, 2);
  for (const [groupIndex, list] of [[0, result.datasheets], [1, result.certificates]]) {
    list.forEach((file, index) => {
      const original = fixture.productVO.fileTypeVOList[groupIndex].detailVOList[index];
      assert.equal(file.fileName, original.fileName);
      assert.equal(file.fileUrl, `https://atta.szlcsc.com${original.fileUrl}`);
      assert.equal(file.raw_file_url, original.fileUrl);
      assert.equal(file.url_status, 'accepted');
      assert.equal(file.evidence_path, `/productVO/fileTypeVOList/${groupIndex}/detailVOList/${index}`);
      assert.equal(Object.hasOwn(file, 'latest'), false);
    });
  }
});

test('real X7R/X7S family ambiguity supports structured X7R without an actual conflict', () => {
  const result = normalizeProductRecord(fixture);
  const signal = result.dielectric_filename_signal;
  assert.equal(signal.source, 'filename');
  assert.equal(signal.usage, 'screening_only');
  assert.deepEqual(signal.values, ['X7R', 'X7S']);
  assert.equal(signal.ambiguous, true);
  assert.equal(signal.family_ambiguity, true);
  assert.equal(signal.conflict, false);
  assert.equal(signal.parameter_conflict, false);
  assert.deepEqual(signal.conflict_reasons, []);
  assert.equal(signal.fast_screen_supported, true);
  assert.equal(signal.fast_screen_status, 'supported');
  assert.deepEqual(signal.fast_screen_sources, ['filename', 'structured']);
  assert.equal(signal.evidence[0].filename, result.certificates[0].fileName);
  assert.equal(signal.evidence[0].evidence_path, '/productVO/fileTypeVOList/1/detailVOList/0/fileName');
  assert.equal(signal.structured_value, 'X7R');
  assert.equal(signal.structured_source, 'structured');
  assert.equal(signal.structured_evidence_path, '/paramLinkedMap/温度系数');
  assert.equal(result.parameters.温度系数, 'X7R');
});

test('missing/malformed records do not invent stock, identity, documents or parameters', () => {
  for (const row of [undefined, null, false, 'text', [], {}, { productVO: null }, { productVO: [] }]) {
    const result = normalizeProductRecord(row);
    for (const key of ['product_id', 'c_number', 'mpn', 'name', 'brand', 'brand_id', 'package', 'stock', 'detail_url', 'parameters']) {
      assert.equal(result[key], null, key);
    }
    assert.deepEqual(result.datasheets, []);
    assert.deepEqual(result.certificates, []);
    assert.equal(result.dielectric_filename_signal.parameter_conflict, null);
    assert.equal(result.dielectric_filename_signal.conflict, false);
    assert.equal(result.dielectric_filename_signal.fast_screen_supported, null);
    assert.equal(result.dielectric_filename_signal.fast_screen_status, 'unknown');
    assert.deepEqual(result.dielectric_filename_signal.fast_screen_sources, []);
  }
  assert.equal(normalizeProductRecord({ productVO: { productCode: 'C3012381', validStockNumber: 5 }, totalStockNumber: 20 }).stock, null);
  assert.equal(normalizeProductRecord({ productVO: { productCode: 'C3012381' } }).detail_url, null);
});

test('zero stock survives; invalid stock and product identifiers cannot turn into facts or URLs', () => {
  for (const stock of [0, '0', 47, '47']) {
    assert.equal(normalizeProductRecord({ productVO: { stockNumber: stock } }).stock, Number(stock));
  }
  for (const stock of ['', ' ', null, false, -1, 0.5, NaN, Infinity, {}, '1e3', Number.MAX_SAFE_INTEGER + 1]) {
    assert.equal(normalizeProductRecord({ productVO: { stockNumber: stock } }).stock, null);
  }
  assert.equal(normalizeProductRecord({ productVO: { productId: 3517029 } }).detail_url, 'https://item.szlcsc.com/3517029.html');
  for (const id of ['C3012381', '../1', '1?x=y', '1/2', '', false, 0, -1, 1.5, Number.MAX_SAFE_INTEGER + 1]) {
    assert.equal(normalizeProductRecord({ productVO: { productId: id } }).detail_url, null);
  }
});

test('relative, absolute and protocol-relative attachment URLs retain the correct host', () => {
  const cases = [
    ['/upload/a.pdf', 'https://atta.szlcsc.com/upload/a.pdf'],
    ['upload/a.pdf', 'https://atta.szlcsc.com/upload/a.pdf'],
    ['https://maker.example/a.pdf?download=1#page=2', 'https://maker.example/a.pdf?download=1#page=2'],
    ['http://maker.example/a.pdf', 'http://maker.example/a.pdf'],
    ['//atta.szlcsc.com/upload/a.pdf', 'https://atta.szlcsc.com/upload/a.pdf'],
    ['//maker.example/a.pdf', 'https://maker.example/a.pdf'],
    [' https://maker.example/a.pdf ', 'https://maker.example/a.pdf'],
  ];
  const result = normalizeProductRecord(withFiles(cases.map(([fileUrl]) => ({ fileUrl }))));
  assert.deepEqual(result.certificates.map(file => file.fileUrl), cases.map(([, expected]) => expected));
});

test('unsafe schemes, disguised controls, malformed authorities and credentials are rejected with evidence retained', () => {
  const unsafe = ['javascript:alert(1)', 'JaVaScRiPt:alert(1)', 'data:application/pdf;base64,AA',
    'file:///C:/secret', 'ftp://example.com/a', 'vbscript:msgbox(1)', 'blob:https://example.com/id',
    'java\nscript:alert(1)', '\u0000https://example.com/a', 'https:\\evil.example/a',
    '/\\evil.example/a', 'https:/evil.example/a', 'https:///evil.example/a',
    '///evil.example/a', 'https://user:password@evil.example/a', '//user@evil.example/a',
    'https://', 'https://[invalid]/a', '#fragment', '?query', 42, {}];
  const result = normalizeProductRecord(withFiles(unsafe.map(fileUrl => ({ fileName: 'X7R.pdf', fileUrl }))));
  assert.equal(result.certificates.length, unsafe.length);
  result.certificates.forEach((file, index) => {
    assert.equal(file.fileUrl, null, String(unsafe[index]));
    assert.equal(file.url_status, 'rejected');
    assert.equal(file.fileName, 'X7R.pdf');
    assert.equal(file.evidence_path, `/productVO/fileTypeVOList/0/detailVOList/${index}`);
  });
});

test('missing fileUrl does not silently promote linkAddress or discard filename evidence', () => {
  const result = normalizeProductRecord(withFiles([{ fileName: 'X7S.pdf', linkAddress: 'https://example.com/fallback' }]));
  assert.equal(result.certificates[0].fileUrl, null);
  assert.equal(result.certificates[0].url_status, 'missing');
  assert.deepEqual(result.dielectric_filename_signal.values, ['X7S']);
  assert.equal(result.parameters, null);
});

test('actual conflict requires the filename set to exclude the structured dielectric', () => {
  const row = withFiles([{ fileName: '电容X7S_REACH.pdf' }], 'certification_data_property', { 温度系数: 'X7R' });
  let signal = normalizeProductRecord(row).dielectric_filename_signal;
  assert.equal(signal.parameter_conflict, true);
  assert.equal(signal.ambiguous, false);
  assert.equal(signal.conflict, true);
  assert.equal(signal.fast_screen_supported, false);
  assert.equal(signal.fast_screen_status, 'conflict');
  assert.deepEqual(signal.fast_screen_sources, ['filename', 'structured']);
  assert.deepEqual(signal.conflict_reasons, ['structured_parameter_mismatch']);
  row.productVO.fileTypeVOList[0].detailVOList.push({ fileName: 'X7R.pdf' });
  signal = normalizeProductRecord(row).dielectric_filename_signal;
  assert.equal(signal.ambiguous, true);
  assert.equal(signal.family_ambiguity, true);
  assert.equal(signal.parameter_conflict, false);
  assert.equal(signal.conflict, false);
  assert.deepEqual(signal.conflict_reasons, []);
  assert.equal(signal.fast_screen_supported, true);
  assert.equal(signal.fast_screen_status, 'supported');
  // Neither family includes this structured dielectric: actual incompatibility.
  row.paramLinkedMap.温度系数 = 'X5R';
  signal = normalizeProductRecord(row).dielectric_filename_signal;
  assert.equal(signal.family_ambiguity, true);
  assert.equal(signal.conflict, true);
  assert.equal(signal.fast_screen_supported, false);
  delete row.paramLinkedMap;
  signal = normalizeProductRecord(row).dielectric_filename_signal;
  assert.equal(signal.parameter_conflict, null);
  assert.equal(signal.conflict, false);
  assert.equal(signal.family_ambiguity, true);
  assert.equal(signal.fast_screen_supported, null);
  assert.equal(signal.fast_screen_status, 'unknown');
  assert.deepEqual(signal.fast_screen_sources, ['filename']);
  assert.deepEqual(signal.conflict_reasons, []);
});

test('F3: X7R/X5R family supports structured X5R without a false conflict', () => {
  const filename = 'MLCC_X7R_X5R系列_RoHS.pdf';
  const result = normalizeProductRecord(withFiles([{ fileName: filename }],
    'certification_data_property', { 温度系数: 'X5R' }));
  const signal = result.dielectric_filename_signal;
  assert.deepEqual(signal.values, ['X7R', 'X5R']);
  assert.equal(signal.family_ambiguity, true);
  assert.equal(signal.ambiguous, true);
  assert.equal(signal.fast_screen_supported, true);
  assert.equal(signal.fast_screen_status, 'supported');
  assert.equal(signal.parameter_conflict, false);
  assert.equal(signal.conflict, false);
  assert.deepEqual(signal.conflict_reasons, []);
  assert.deepEqual(signal.fast_screen_sources, ['filename', 'structured']);
  assert.deepEqual(signal.evidence, [{ source: 'filename', filename,
    evidence_path: '/productVO/fileTypeVOList/0/detailVOList/0/fileName', values: ['X7R', 'X5R'] }]);
  assert.equal(result.parameters.温度系数, 'X5R');
});

test('filename tokens cover every comparable class including C0G/COG and NP0/NPO', () => {
  for (const token of ['X5R', 'X6S', 'X7R', 'X7S', 'Y5V', 'Z5U', 'C0G', 'COG', 'NP0', 'NPO']) {
    const signal = normalizeProductRecord(withFiles([{ fileName: `MLCC_${token.toLowerCase()}系列_RoHS.pdf` }],
      'certification_data_property', { 温度系数: token })).dielectric_filename_signal;
    assert.deepEqual(signal.values, [token]);
    assert.equal(signal.fast_screen_supported, true, token);
    assert.equal(signal.family_ambiguity, false, token);
    assert.equal(signal.conflict, false, token);
  }
});

test('O/0 spelling variants compare consistently while retaining filename tokens', () => {
  for (const [filenameTokens, structured] of [
    ['COG', 'C0G'], ['C0G', 'COG'], ['NPO', 'NP0'], ['NP0', 'NPO'],
    ['C0G_COG', 'C0G'], ['NP0_NPO', 'NP0'],
  ]) {
    const signal = normalizeProductRecord(withFiles([{ fileName: `${filenameTokens}系列.pdf` }],
      'certification_data_property', { 温度系数: structured })).dielectric_filename_signal;
    assert.deepEqual(signal.values, filenameTokens.split('_'));
    assert.equal(signal.fast_screen_supported, true);
    assert.equal(signal.family_ambiguity, false);
    assert.equal(signal.conflict, false);
    assert.equal(signal.structured_value, structured);
  }
});

test('expanded dielectric grammar still excludes tokens embedded in complete MPNs', () => {
  for (const token of ['X5R', 'X7R', 'Y5V', 'Z5U', 'C0G', 'COG', 'NP0', 'NPO']) {
    const signal = normalizeProductRecord(withFiles([
      { fileName: `CSA0603${token}104K500JT.pdf` },
      { fileName: `A${token}.pdf` },
      { fileName: `${token}104.pdf` },
    ], 'certification_data_property', { 温度系数: token })).dielectric_filename_signal;
    assert.deepEqual(signal.values, [], token);
    assert.deepEqual(signal.evidence, [], token);
    assert.equal(signal.fast_screen_supported, null, token);
    assert.equal(signal.fast_screen_status, 'unknown', token);
    assert.equal(signal.conflict, false, token);
  }
});

test('unknown structured values with multiple filename classes remain unknown and ambiguous', () => {
  for (const value of [undefined, null, '', '未知', 'X7R/X7S', 0, { value: 'X7R' }]) {
    const row = withFiles([{ fileName: 'X7R_X7S系列.pdf' }], 'certification_data_property', { 温度系数: value });
    const signal = normalizeProductRecord(row).dielectric_filename_signal;
    assert.equal(signal.family_ambiguity, true);
    assert.equal(signal.ambiguous, true);
    assert.equal(signal.fast_screen_supported, null);
    assert.equal(signal.fast_screen_status, 'unknown');
    assert.equal(signal.parameter_conflict, null);
    assert.equal(signal.conflict, false);
    assert.deepEqual(signal.conflict_reasons, []);
    assert.deepEqual(signal.fast_screen_sources, ['filename']);
  }
});

test('screening matches normalized structured values but requires filename evidence', () => {
  const row = withFiles([{ fileName: 'X7R_X7S系列.pdf' }], 'certification_data_property',
    { 温度系数: '<SPAN> x7s </SPAN>' });
  let signal = normalizeProductRecord(row).dielectric_filename_signal;
  assert.equal(signal.fast_screen_supported, true);
  assert.equal(signal.conflict, false);
  assert.equal(signal.family_ambiguity, true);
  // A generic certificate cannot corroborate a structured dielectric on its own.
  row.productVO.fileTypeVOList[0].detailVOList[0].fileName = 'ROHS认证.pdf';
  signal = normalizeProductRecord(row).dielectric_filename_signal;
  assert.equal(signal.fast_screen_supported, null);
  assert.equal(signal.fast_screen_status, 'unknown');
  assert.equal(signal.conflict, false);
  assert.equal(signal.family_ambiguity, false);
  assert.deepEqual(signal.fast_screen_sources, ['structured']);
});

test('only certificate filename tokens are signals; no specs or version are inferred', () => {
  const row = withFiles([
    { fileName: '电容x7r_ROHS.pdf', fileUrl: '/20261020/X7S.pdf' },
    { fileName: 'CSA0603X7S104K500JT.pdf' },
    { fileName: 'AX7R_X7S2.pdf' },
  ]);
  row.productVO.productModel = 'CSA0603X7S104K500JT';
  row.productVO.fileTypeVOList.push({ fileType: 'pdf_property', detailVOList: [{ fileName: 'X7S 50V 最新版.pdf' }] });
  const result = normalizeProductRecord(row);
  assert.deepEqual(result.dielectric_filename_signal.values, ['X7R']);
  assert.equal(result.dielectric_filename_signal.evidence.length, 1);
  assert.equal(result.parameters, null);
  assert.equal(result.dielectric_filename_signal.conflict, false);
  assert.equal(Object.hasOwn(result, 'voltage'), false);
  assert.equal(Object.hasOwn(result, 'latest'), false);
});

test('multiple datasheets and other document types preserve classification and original indices', () => {
  const row = { productVO: { fileTypeVOList: [null,
    { fileType: 'industry_information', detailVOList: [null, { fileName: '选型手册.pdf', fileUrl: '/manual.pdf' }] },
    { fileType: 'pdf_property', detailVOList: [{ fileName: 'old.pdf', fileUrl: '/old.pdf' }, { fileName: 'new.pdf', fileUrl: '/new.pdf' }] },
    { fileType: 'unknown', detailVOList: 'bad' },
  ] } };
  const result = normalizeProductRecord(row);
  assert.deepEqual(result.datasheets.map(file => file.fileName), ['old.pdf', 'new.pdf']);
  assert.equal(result.other_documents[0].file_type, 'industry_information');
  assert.equal(result.other_documents[0].evidence_path, '/productVO/fileTypeVOList/1/detailVOList/1');
  assert.deepEqual(result.certificates, []);
});

test('structured unknown parameters survive without fabrication, mutation or prototype pollution', () => {
  const row = structuredClone(fixture);
  row.paramLinkedMap.未知参数 = { values: [0, null, 'uninterpreted'] };
  Object.defineProperty(row.paramLinkedMap, '__proto__', { value: { polluted: true }, enumerable: true });
  const before = structuredClone(row);
  const result = normalizeProductRecord(row);
  assert.deepEqual(row, before);
  assert.deepEqual(result.parameters.未知参数, { values: [0, null, 'uninterpreted'] });
  assert.equal(Object.hasOwn(result.parameters, '__proto__'), true);
  assert.equal({}.polluted, undefined);
  result.parameters.未知参数.values.push('changed');
  result.parameters_raw.温度系数 = 'changed';
  result.datasheets[0].fileName = 'changed';
  assert.deepEqual(row, before);
  assert.deepEqual(result.parameters_raw.未知参数, before.paramLinkedMap.未知参数);
});
