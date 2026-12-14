// Armazenamento simples em arquivo JSON (suficiente para protótipo).
// Troque por um banco de dados de verdade quando for para produção.
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { seed } from './data/seed.js';

const DB_FILE = process.env.DB_FILE ?? join(dirname(fileURLToPath(import.meta.url)), '..', 'storage', 'db.json');

let state;
let writing = Promise.resolve();

export async function loadDb() {
  try {
    state = JSON.parse(await readFile(DB_FILE, 'utf8'));
  } catch (err) {
    if (err.code !== 'ENOENT') throw err;
    state = structuredClone(seed);
    await persist();
  }
  return state;
}

export function db() {
  if (!state) throw new Error('Banco não carregado. Chame loadDb() antes.');
  return state;
}

/** Grava o estado em disco, serializando as escritas. */
export function persist() {
  writing = writing.then(async () => {
    await mkdir(dirname(DB_FILE), { recursive: true });
    await writeFile(DB_FILE, JSON.stringify(state, null, 2));
  });
  return writing;
}
