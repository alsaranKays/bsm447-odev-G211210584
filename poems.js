export const POETRY_API = 'https://poetrydb.org/author/Emily%20Dickinson';

/** @typedef {{ id: string, title: string, author: string, lines: string[], linecount: number }} Poem */

/** @param {Poem[]} poems @param {string} query @returns {Poem[]} */
export function filterPoemsByTitle(poems, query) {
  const normalizedQuery = query.trim().toLowerCase();
  return poems.filter((poem) => poem.title.toLowerCase().includes(normalizedQuery));
}

/** @param {unknown} data @returns {Poem[]} */
export function normalizePoems(data) {
  if (!Array.isArray(data)) {
    throw new Error('Beklenmeyen şiir yanıtı.');
  }

  const poems = new Map();

  for (const item of data) {
    if (!item || typeof item !== 'object') continue;
    const { title, author, lines, linecount } =
      /** @type {{ title?: unknown, author?: unknown, lines?: unknown, linecount?: unknown }} */ (item);

    if (
      typeof title !== 'string' ||
      !title.trim() ||
      author !== 'Emily Dickinson' ||
      !Array.isArray(lines) ||
      !lines.every((line) => typeof line === 'string') ||
      !lines.some((line) => line.trim()) ||
      !['string', 'number'].includes(typeof linecount) ||
      !/^\d+$/.test(String(linecount)) ||
      !Number.isSafeInteger(Number(linecount)) ||
      Number(linecount) < 1
    ) {
      continue;
    }

    // Aynı başlıklı farklı şiirler, API sırası değişse bile ayrı kalır.
    const id = JSON.stringify([author, title, lines]);
    poems.set(id, { id, title, author, lines, linecount: Number(linecount) });
  }

  if (data.length > 0 && poems.size === 0) {
    throw new Error('Yanıtta geçerli şiir bulunamadı.');
  }

  return [...poems.values()];
}

/** @param {AbortSignal} signal */
export async function fetchPoems(signal) {
  const response = await fetch(POETRY_API, { signal });
  if (!response.ok) {
    throw new Error(`PoetryDB yanıtı: ${response.status}`);
  }
  return normalizePoems(await response.json());
}
