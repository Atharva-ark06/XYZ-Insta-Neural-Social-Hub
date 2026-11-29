import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const html = readFileSync(join(root, 'index.html'), 'utf8');
function fragment(start, end) {
  const a = html.indexOf(start), b = html.indexOf(end, a);
  assert.ok(a >= 0 && b > a, 'Expected source boundaries: ' + start);
  return html.slice(a, b);
}
const source = [
  fragment('  function escapeHtml(', '  // This is a browser-only'),
  fragment('  function validUsername(', '  function bytesToHex('),
  fragment('  function bytesToHex(', '  async function hashPassword('),
  fragment('  function createSyntheticPosts(', '  function renderFeed('),
].join('\n');
const helpers = vm.runInNewContext(
  source + '\n({escapeHtml,validUsername,safeImageUrl,isSupportedImageHeader,hexToBytes,constantTimeHexEqual,createSyntheticPosts})',
  { URL, Date, Uint8Array, window: { location: { href: 'https://demo.invalid/' } } },
);
const directory = join(root, 'tests', 'hardening_cases');
const filenames = readdirSync(directory).filter(s => /^HARDEN-\d{4}\.json$/.test(s)).sort();

test('hardening cases are consecutive, unique and nonempty', () => {
  assert.ok(filenames.length > 0);
  for (const [i, filename] of filenames.entries()) {
    assert.equal(filename, 'HARDEN-' + String(i + 1).padStart(4, '0') + '.json');
  }
});
for (const filename of filenames) {
  const c = JSON.parse(readFileSync(join(directory, filename), 'utf8'));
  test(filename + ': ' + c.description, () => {
    assert.equal(c.case_id + '.json', filename);
    assert.equal(c.synthetic, true);
    switch (c.kind) {
      case 'username':
        assert.equal(helpers.validUsername(c.input), c.expected);
        break;
      case 'image_url':
        assert.equal(helpers.safeImageUrl(c.input), c.expected);
        break;
      case 'escape_html':
        assert.equal(helpers.escapeHtml(c.input), c.expected);
        break;
      case 'image_signature':
        assert.equal(helpers.isSupportedImageHeader(c.mime, c.bytes), c.expected);
        break;
      case 'verifier_equal':
        assert.equal(helpers.constantTimeHexEqual(c.first, c.second), c.expected);
        break;
      case 'hex_valid':
        assert.deepEqual(Array.from(helpers.hexToBytes(c.input)), c.expected);
        break;
      case 'hex_invalid':
        assert.throws(() => helpers.hexToBytes(c.input), /Invalid password hash/);
        break;
      case 'synthetic_post': {
        const posts = helpers.createSyntheticPosts();
        assert.equal(posts.length, 8);
        assert.ok(posts.every(p => p.text.startsWith('[SYNTHETIC POST]')));
        assert.equal(posts[c.index].id, 'synthetic-' + (c.index + 1));
        assert.equal(posts[c.index].baseLikes, c.expected);
        break;
      }
      default: assert.fail('Unsupported test case kind: ' + c.kind);
    }
  });
}
