#!/usr/bin/env node
// Thin stdio client for an explicitly installed lcsc-mcp-server-node checkout.
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createHash } from 'node:crypto';

const skillRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const requiredTools = ['lcsc_search', 'lcsc_detail', 'lcsc_datasheet'];

export function normalizeCode(value) {
  const code = String(value).trim().toUpperCase();
  if (!/^C?\d+$/.test(code)) throw new Error(`Invalid LCSC code: ${value}`);
  return code.startsWith('C') ? code : `C${code}`;
}

export function parseArgs(argv) {
  const options = {}, values = [];
  const allowed = ['server-root', 'out', 'page', 'page-size'];
  for (let i = 0; i < argv.length; i++) {
    if (!argv[i].startsWith('--')) { values.push(argv[i]); continue; }
    const key = argv[i].slice(2);
    if (!allowed.includes(key) || key in options || !argv[i + 1] || argv[i + 1].startsWith('--')) {
      throw new Error(`Unknown, repeated or incomplete option: ${argv[i]}`);
    }
    options[key] = argv[++i];
  }
  const [action, ...inputs] = values;
  if (!['check', 'search', 'detail', 'datasheet'].includes(action)) {
    throw new Error('Usage: node lcsc.mjs check | search "keyword" | detail C123 C456 | datasheet C123 [--server-root PATH] [--out NEW.json] [--page 1 --page-size 10]');
  }
  if (action !== 'search' && ('page' in options || 'page-size' in options)) throw new Error('Pagination applies only to search');
  let requests = [];
  if (action === 'check') {
    if (inputs.length) throw new Error('check accepts no arguments');
  } else if (action === 'search') {
    if (inputs.length !== 1 || !inputs[0].trim() || inputs[0].trim().length > 100) throw new Error('Supply one quoted search keyword (1–100 characters)');
    const page = Number(options.page ?? 1), size = Number(options['page-size'] ?? 10);
    if (!Number.isSafeInteger(page) || page < 1 || !Number.isSafeInteger(size) || size < 1 || size > 50) throw new Error('Invalid page or page-size (1–50)');
    requests = [{name: 'lcsc_search', arguments: {keyword: inputs[0].trim(), page, page_size: size}}];
  } else {
    if (!inputs.length || inputs.length > 20) throw new Error('Supply 1–20 C-numbers');
    requests = [...new Set(inputs.map(normalizeCode))].map(code => ({name: `lcsc_${action}`, arguments: {product_code: code}}));
  }
  return {action, options, requests};
}

export function assessResult(request, result) {
  if (result?.isError) return {status: 'tool_error'};
  const text = result?.content?.filter(c => c.type === 'text').map(c => c.text).join('\n') ?? '';
  if (request.name === 'lcsc_detail') {
    if (text.trim() === '未找到该元器件的详细信息。') return {status: 'not_found'};
    const match = /^=== (C\d+) ===\r?$/m.exec(text);
    if (!match || match[1] !== request.arguments.product_code) return {status: 'unrecognized_or_mismatched_result'};
    const field = name => new RegExp(`^${name}: (.*)$`, 'm').exec(text)?.[1]?.trim() || null;
    if (!field('型号') || !field('厂商')) return {status: 'incomplete_identity'};
    return {status: 'observed', identity: {c_number: match[1], mpn: field('型号'), brand: field('厂商')}};
  }
  if (request.name === 'lcsc_search') {
    if (text.trim() === '未找到匹配的元器件。') return {status: 'empty_reported_by_adapter'};
    const codes = [...text.matchAll(/^\d+\. \[(C\d+)\]/gm)].map(m => m[1]);
    return codes.length ? {status: 'observed', c_numbers: [...new Set(codes)]} : {status: 'unrecognized_result'};
  }
  if (text.trim() === '该元器件暂无数据手册链接。') return {status: 'no_link_reported_by_adapter'};
  const url = /^数据手册下载链接: (https?:\/\/\S+)\s*$/u.exec(text)?.[1];
  return url ? {status: 'link_only_unverified', url} : {status: 'unrecognized_result'};
}

export function evidenceLimits() {
  return {
    source_region: 'overseas JLCPCB search / international LCSC detail; not domestic szlcsc procurement data',
    domestic_or_mainland_filter_applied: false,
    currency: 'raw adapter display only; search hardcodes $ and detail may default to $; not verified CNY or ISO currency',
    stock: 'reported only; upstream adapter can coerce missing stock to zero',
    minimum_order: 'raw 最小起订 uses minPacketNumber; verify MOQ and order multiple separately on domestic storefront',
    freshness: 'observation timestamp is not upstream fetched-at; adapter has an unlabelled one-hour in-process cache',
    manufacturer_gate: 'not performed; retrieved links and marketplace parameters do not validate electrical fit or latest documents',
    upstream_contract: 'community adapter uses undocumented endpoints and text output; format checks do not verify upstream business status or completeness'
  };
}

export async function main(argv) {
  // Validate arguments before reading config, importing dependencies or starting a child.
  const {action, options, requests} = parseArgs(argv);
  let local = {};
  if (!options['server-root']) {
    try { local = JSON.parse(await readFile(path.join(skillRoot, 'local/lcsc-mcp.json'), 'utf8')); }
    catch (error) { if (error.code !== 'ENOENT') throw error; }
  }
  const configured = options['server-root'] ?? local.server_root;
  if (!configured || !path.isAbsolute(configured)) throw new Error('Set an absolute --server-root or local/lcsc-mcp.json server_root; nothing is auto-installed');
  const serverRoot = path.resolve(configured);
  const entrypoint = path.join(serverRoot, 'dist/index.js');
  const sdk = path.join(serverRoot, 'node_modules/@modelcontextprotocol/sdk/dist/esm');
  const [pkgText, sdkText, built, lock] = await Promise.all([
    readFile(path.join(serverRoot, 'package.json'), 'utf8'),
    readFile(path.join(serverRoot, 'node_modules/@modelcontextprotocol/sdk/package.json'), 'utf8'),
    readFile(entrypoint), readFile(path.join(serverRoot, 'package-lock.json'))
  ]);
  const pkg = JSON.parse(pkgText);
  if (pkg.name !== 'lcsc-mcp-server') throw new Error('server-root is not the expected lcsc-mcp-server package');
  const output = options.out ? path.resolve(options.out) : null;
  // Refuse to overwrite existing evidence, before any network calls.
  if (output) { await mkdir(path.dirname(output), {recursive: true}); await writeFile(output, '{}\n', {flag: 'wx'}); }
  const report = {
    schema_version: 1, action, started_at_utc: new Date().toISOString(),
    source: {
      server_root: serverRoot, package_version: pkg.version, sdk_version: JSON.parse(sdkText).version,
      node_version: process.version,
      entrypoint_sha256: createHash('sha256').update(built).digest('hex'),
      package_lock_sha256: createHash('sha256').update(lock).digest('hex')
    },
    execution: {transport: 'stdio', serialized: true, initial_query_delay_ms: 3000, upstream_headers_timeout_ms: 15000, max_retries: 1, min_interval_ms: 3000, tool_timeout_ms: 90000},
    limits: evidenceLimits(), calls: []
  };
  let client, transport;
  try {
    const {Client} = await import(pathToFileURL(path.join(sdk, 'client/index.js')).href);
    const {StdioClientTransport} = await import(pathToFileURL(path.join(sdk, 'client/stdio.js')).href);
    transport = new StdioClientTransport({
      command: process.execPath, args: [entrypoint], cwd: serverRoot, stderr: 'pipe',
      env: {LCSC_MCP_MAX_RETRIES: '1', LCSC_MCP_REQUEST_TIMEOUT_MS: '15000', LCSC_MCP_MIN_INTERVAL_MS: '3000', LCSC_MCP_BACKOFF_BASE_MS: '10000', LCSC_MCP_COOLDOWN_AFTER_403_MS: '30000'}
    });
    // Drain logs without mixing them into JSON output or collecting environment values.
    transport.stderr?.on('data', bytes => process.stderr.write(bytes));
    client = new Client({name: 'embedded-developer-lcsc-bridge', version: '1.0.0'});
    await client.connect(transport, {timeout: 15000});
    report.server = client.getServerVersion();
    report.tools = (await client.listTools(undefined, {timeout: 15000})).tools.map(t => t.name);
    if (!requiredTools.every(name => report.tools.includes(name))) throw new Error('Required MCP tools are missing');
    // Each CLI invocation starts a fresh limiter. This delay also spaces sequential
    // invocations; callers must still avoid overlapping bridge processes.
    if (requests.length) await new Promise(resolve => setTimeout(resolve, 3000));
    for (const request of requests) {
      const call = {request, requested_at_utc: new Date().toISOString()};
      report.calls.push(call);
      try {
        call.raw_result = await client.callTool(request, undefined, {timeout: 90000});
        call.observed_at_utc = new Date().toISOString();
        call.assessment = assessResult(request, call.raw_result);
      } catch (error) {
        call.assessment = {status: 'client_error', message: error.message};
      }
      call.completed_at_utc = new Date().toISOString();
      if (['tool_error', 'client_error', 'unrecognized_or_mismatched_result', 'incomplete_identity', 'unrecognized_result'].includes(call.assessment.status)) {
        // Do not multiply retries/limited calls; preserve partial evidence and use the storefront.
        break;
      }
    }
  } catch (error) { report.fatal_error = error.message; }
  finally {
    if (client) await client.close().catch(() => {});
    else if (transport) await transport.close().catch(() => {});
    report.completed_at_utc = new Date().toISOString();
    const failures = new Set(['tool_error', 'client_error', 'unrecognized_or_mismatched_result', 'incomplete_identity', 'unrecognized_result']);
    report.ok = !report.fatal_error && report.calls.length === requests.length && !report.calls.some(c => failures.has(c.assessment.status));
    report.ok_meaning = 'protocol/recognized response only; not a procurement or design approval';
    const json = JSON.stringify(report, null, 2) + '\n';
    if (output) await writeFile(output, json);
    process.stdout.write(json);
  }
  return report.ok ? 0 : 1;
}

if (process.argv[1] && pathToFileURL(path.resolve(process.argv[1])).href === import.meta.url) {
  try { process.exitCode = await main(process.argv.slice(2)); }
  catch (error) { process.stdout.write(JSON.stringify({ok: false, error: error.message}) + '\n'); process.exitCode = 1; }
}
