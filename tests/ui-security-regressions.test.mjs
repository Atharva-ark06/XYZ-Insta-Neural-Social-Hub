import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const html = readFileSync(join(root, 'index.html'), 'utf8');
function section(start, end) {
  const a = html.indexOf(start), b = html.indexOf(end, a);
  assert.ok(a >= 0 && b > a, 'Missing HTML source section ' + start);
  return html.slice(a,b);
}
const source = [
  section('  function escapeHtml(', '  // This is a browser-only'),
  section('  function validUsername(', '  function bytesToHex('),
].join('\n');
const helpers = vm.runInNewContext(
  source + '\n({escapeHtml, validUsername, safeImageUrl, isSupportedImageHeader})',
  {URL},
);
const directory = join(root, 'tests', 'ui_security_cases');
const files = readdirSync(directory).filter(name => /^UISEC-\d{4}\.json$/.test(name)).sort();

test('UI and security regression case IDs are consecutive', () => {
  assert.ok(files.length >= 1);
  files.forEach((name, index) =>
    assert.equal(name, 'UISEC-' + String(index+1).padStart(4,'0') + '.json'));
});
test('dashboard visibly discloses fictional feed data', () => {
  assert.match(html, /Demo feed · fictional posts generated in this browser/);
  assert.match(html, /aria-label', saved === 'dark'/);
  assert.doesNotMatch(html, /\.github\/dependabot\.yml/);
});
for (const name of files) {
  const c=JSON.parse(readFileSync(join(directory,name),'utf8'));
  test(name+': '+c.description,()=>{
    assert.equal(c.case_id+'.json',name);
    assert.equal(c.synthetic,true);
    switch(c.kind){
      case 'username': assert.equal(helpers.validUsername(c.input),c.expected);break;
      case 'image_url': assert.equal(helpers.safeImageUrl(c.input),c.expected);break;
      case 'escape_html': assert.equal(helpers.escapeHtml(c.input),c.expected);break;
      case 'image_signature': assert.equal(helpers.isSupportedImageHeader(c.mime,c.bytes),c.expected);break;
      default: assert.fail('Unsupported regression case kind '+c.kind);
    }
  });
}
