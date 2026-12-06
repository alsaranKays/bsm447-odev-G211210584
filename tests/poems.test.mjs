import assert from 'node:assert/strict';
import { test } from 'node:test';
import { fetchPoems, filterPoemsByTitle, normalizePoems, POETRY_API } from '../poems.js';

const poem = {
  title: 'Sample title',
  author: 'Emily Dickinson',
  lines: ['First line', '', '  Second line'],
  linecount: '2',
};

test('arama başlıkları boşlukları keserek büyük-küçük harfi yok sayar', () => {
  const secondPoem = { ...poem, id: 'second', title: 'Hope Is the Thing with Feathers' };
  const poems = [{ ...poem, id: 'first' }, secondPoem];

  assert.deepEqual(filterPoemsByTitle(poems, '  hOpE '), [secondPoem]);
  assert.deepEqual(filterPoemsByTitle(poems, '   '), poems);
  assert.deepEqual(filterPoemsByTitle(poems, 'missing'), []);
  assert.equal(poems.length, 2);
});

test('korunacak dizeleri ve API dize sayısını ayrı tutar', () => {
  const [result] = normalizePoems([poem]);

  assert.deepEqual(result.lines, poem.lines);
  assert.equal(result.linecount, 2);
});

test('aynı başlıklı farklı şiirleri ayırır, tekrarlanan kaydı bir kez saklar', () => {
  const other = { ...poem, lines: ['Different line'], linecount: '1' };
  const unique = normalizePoems([poem, other, poem]);
  const [first, second] = unique;

  assert.equal(unique.length, 2);
  assert.notEqual(first.id, second.id);
  assert.deepEqual(normalizePoems([other, poem]).map((item) => item.id), [second.id, first.id]);
});

test('boş yanıta izin verir ve geçersiz yanıtı bildirir', () => {
  assert.deepEqual(normalizePoems([]), []);
  assert.throws(() => normalizePoems({ status: 404 }), /Beklenmeyen/);
  assert.throws(() => normalizePoems([{ ...poem, lines: [12] }]), /geçerli şiir bulunamadı/);
  assert.deepEqual(
    normalizePoems([{ ...poem, linecount: 'eksi' }, poem]).map((item) => item.title),
    [poem.title],
  );
});

test('PoetryDB isteğine iptal sinyalini iletir ve yanıtı doğrular', async (context) => {
  const { signal } = new AbortController();
  context.mock.method(globalThis, 'fetch', async (url, options) => {
    assert.equal(url, POETRY_API);
    assert.equal(options.signal, signal);
    return Response.json([poem]);
  });

  assert.deepEqual(await fetchPoems(signal), normalizePoems([poem]));
});

test('başarısız HTTP durumunu uygulamaya iletir', async (context) => {
  context.mock.method(globalThis, 'fetch', async () => new Response(null, { status: 503 }));

  await assert.rejects(fetchPoems(new AbortController().signal), /PoetryDB yanıtı: 503/);
});
