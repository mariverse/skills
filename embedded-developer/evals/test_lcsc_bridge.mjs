import test from 'node:test';
import assert from 'node:assert/strict';
import {parseArgs, normalizeCode, assessResult, evidenceLimits} from '../scripts/lcsc.mjs';

const result = text => ({content: [{type: 'text', text}]});
const detail = {name: 'lcsc_detail', arguments: {product_code: 'C123'}};

test('validates all batch identifiers before execution and deduplicates aliases', () => {
  assert.equal(normalizeCode(' c123 '), 'C123');
  assert.deepEqual(parseArgs(['detail', '123', 'C123', 'c456']).requests.map(r => r.arguments.product_code), ['C123', 'C456']);
  assert.throws(() => parseArgs(['detail', 'C123', '../456']));
  for (const value of ['', 'C', 'C12.3', '-1', 'C1&whoami', '１２３']) assert.throws(() => normalizeCode(value));
});

test('rejects malformed requests and options instead of silently ignoring them', () => {
  for (const args of [[], ['search', ' '], ['search', 'x', '--page-size', '51'], ['search', 'x', '--page', '1.2'], ['search', 'x', '--page', 'Infinity'], ['search', 'x', '--unknown', '1'], ['check', 'C1'], ['detail'], ['detail', 'C1', '--page', '2'], ['check', '--out'], ['check', '--out', 'a', '--out', 'b']]) {
    assert.throws(() => parseArgs(args), args.join(' '));
  }
  assert.deepEqual(parseArgs(['search', '  1117 3.3  ', '--page', '2', '--page-size', '5']).requests[0].arguments, {keyword: '1117 3.3', page: 2, page_size: 5});
});

test('detail identity must match the requested exact C-number with MPN and brand', () => {
  assert.deepEqual(assessResult(detail, result('=== C123 ===\n型号: ABC-3.3\n厂商: Maker')), {status: 'observed', identity: {c_number: 'C123', mpn: 'ABC-3.3', brand: 'Maker'}});
  assert.equal(assessResult(detail, result('=== C999 ===\n型号: ABC\n厂商: Maker')).status, 'unrecognized_or_mismatched_result');
  assert.equal(assessResult(detail, result('=== C123 ===\n型号: \n厂商: Maker')).status, 'incomplete_identity');
  assert.equal(assessResult(detail, result('未找到该元器件的详细信息。')).status, 'not_found');
});

test('tool errors and unexpected content cannot be reported as observed data', () => {
  assert.equal(assessResult(detail, {...result('=== C123 ===\n型号: ABC\n厂商: Maker'), isError: true}).status, 'tool_error');
  assert.equal(assessResult(detail, result('<html>blocked</html>')).status, 'unrecognized_or_mismatched_result');
  assert.equal(assessResult({name: 'lcsc_search'}, result('upstream schema changed')).status, 'unrecognized_result');
});

test('extracts only listing identities, with deduplication and honest empty status', () => {
  const request = {name: 'lcsc_search'};
  assert.deepEqual(assessResult(request, result('1. [C1] one\n2. [C2] two\n3. [C1] duplicate\n数据手册: https://x/C999.pdf')).c_numbers, ['C1', 'C2']);
  assert.equal(assessResult(request, result('未找到匹配的元器件。')).status, 'empty_reported_by_adapter');
});

test('datasheet retrieval is only an unverified link; absence and unknown formats stay explicit', () => {
  const request = {name: 'lcsc_datasheet'};
  assert.deepEqual(assessResult(request, result('数据手册下载链接: https://example.com/a.pdf')), {status: 'link_only_unverified', url: 'https://example.com/a.pdf'});
  assert.equal(assessResult(request, result('该元器件暂无数据手册链接。')).status, 'no_link_reported_by_adapter');
  assert.equal(assessResult(request, result('数据手册下载链接: javascript:bad')).status, 'unrecognized_result');
});

test('evidence metadata cannot label overseas responses as domestic or document-verified', () => {
  const limits = evidenceLimits();
  assert.equal(limits.domestic_or_mainland_filter_applied, false);
  assert.match(limits.source_region, /not domestic/);
  assert.match(limits.currency, /not verified CNY/);
  assert.match(limits.freshness, /not upstream fetched-at/);
  assert.match(limits.minimum_order, /minPacketNumber/);
  assert.match(limits.manufacturer_gate, /not performed/);
});
