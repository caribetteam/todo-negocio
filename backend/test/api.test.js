import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

let server;
let base;
let dir;

before(async () => {
  dir = await mkdtemp(join(tmpdir(), 'todo-negocio-'));
  process.env.DB_FILE = join(dir, 'db.json');
  const { loadDb } = await import('../src/db.js');
  const { createApp } = await import('../src/app.js');
  await loadDb();
  server = createApp().listen(0);
  base = `http://localhost:${server.address().port}/api`;
});

after(async () => {
  server.close();
  await rm(dir, { recursive: true, force: true });
});

const json = (method, body) => ({ method, headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });

test('lista negócios e filtra por categoria e busca', async () => {
  const todos = await (await fetch(`${base}/negocios`)).json();
  assert.equal(todos.length, 3);
  const fornecedores = await (await fetch(`${base}/negocios?categoria=Fornecedores`)).json();
  assert.deepEqual(fornecedores.map((n) => n.id), ['raiz-e-grao']);
  const busca = await (await fetch(`${base}/negocios?q=computador`)).json();
  assert.deepEqual(busca.map((n) => n.id), ['oficina-digital']);
  const cidade = await (await fetch(`${base}/negocios?cidade=Valinhos`)).json();
  assert.equal(cidade.length, 1);
});

test('estabelecimento de exemplo tem progresso 1 de 4', async () => {
  const e = await (await fetch(`${base}/estabelecimentos/mercadinho-boa-esquina`)).json();
  assert.deepEqual(e.progresso, { concluidas: 1, total: 4 });
  assert.equal(e.proximoPassoId, 'formalizacao');
});

test('valida cadastro de estabelecimento', async () => {
  const r = await fetch(`${base}/estabelecimentos`, json('POST', { nome: '', cnpj: '11.111.111/1111-11' }));
  assert.equal(r.status, 400);
  const body = await r.json();
  assert.ok(body.campos.nome && body.campos.atividadeId && body.campos.uf && body.campos.cnpj);
});

test('cadastra estabelecimento e atualiza etapa', async () => {
  const r = await fetch(
    `${base}/estabelecimentos`,
    json('POST', { nome: 'Loja Teste', atividadeId: 'vestuario', uf: 'SP', municipio: 'Campinas', cnpj: '11.222.333/0001-81' })
  );
  assert.equal(r.status, 201);
  const e = await r.json();
  assert.equal(e.progresso.concluidas, 2);
  const p = await fetch(`${base}/estabelecimentos/${e.id}/etapas/licencas`, json('PATCH', { status: 'concluido' }));
  assert.equal((await p.json()).progresso.concluidas, 3);
});

test('envia contato para negócio', async () => {
  const r = await fetch(`${base}/negocios/raiz-e-grao/contatos`, json('POST', { nome: 'Ana', email: 'ana@exemplo.com', mensagem: 'Olá, quero um orçamento.' }));
  assert.equal(r.status, 201);
});
