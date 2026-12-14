import express from 'express';
import { existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createApp } from './app.js';
import { loadDb } from './db.js';

const PORT = Number(process.env.PORT ?? 3000);
const here = dirname(fileURLToPath(import.meta.url));
const frontendDist = join(here, '..', '..', 'frontend', 'dist', 'frontend', 'browser');

await loadDb();
const app = createApp();

// Em produção, serve o Angular compilado (npm run build no frontend).
if (existsSync(frontendDist)) {
  app.use(express.static(frontendDist));
  app.get(/^\/(?!api\/).*/, (_req, res) => res.sendFile(join(frontendDist, 'index.html')));
}

app.listen(PORT, () => {
  console.log(`API Todo Negócio em http://localhost:${PORT}/api (Node ${process.version})`);
});
