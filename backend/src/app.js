import express from 'express';
import cors from 'cors';
import { randomUUID } from 'node:crypto';
import { db, persist } from './db.js';
import { atividades, estados, etapasPadrao, statusEtapa } from './data/referencias.js';

const normalizar = (s = '') =>
  String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();

const slug = (s) => normalizar(s).replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

/** Valida CNPJ (dígitos verificadores). Aceita com ou sem máscara. */
export function cnpjValido(valor) {
  const c = String(valor).replace(/\D/g, '');
  if (c.length !== 14 || /^(\d)\1+$/.test(c)) return false;
  const dv = (base) => {
    let soma = 0;
    let peso = base.length - 7;
    for (const d of base) {
      soma += Number(d) * peso--;
      if (peso < 2) peso = 9;
    }
    const r = soma % 11;
    return r < 2 ? 0 : 11 - r;
  };
  const d1 = dv(c.slice(0, 12));
  const d2 = dv(c.slice(0, 12) + d1);
  return c.endsWith(`${d1}${d2}`);
}

function montarEstabelecimento(e) {
  const atividade = atividades.find((a) => a.id === e.atividadeId);
  const etapas = etapasPadrao.map((etapa) => ({ ...etapa, status: e.checklist[etapa.id] ?? 'a-verificar' }));
  const concluidas = etapas.filter((x) => x.status === 'concluido').length;
  const proxima = etapas.find((x) => x.status === 'em-andamento') ?? etapas.find((x) => x.status !== 'concluido') ?? null;
  return {
    ...e,
    atividade: atividade?.nome ?? e.atividadeId,
    etapas,
    progresso: { concluidas, total: etapas.length },
    proximoPassoId: proxima?.id ?? null
  };
}

function erro(res, status, mensagem, campos) {
  return res.status(status).json({ mensagem, ...(campos && { campos }) });
}

export function createApp() {
  const app = express();
  app.use(cors());
  app.use(express.json({ limit: '100kb' }));

  const api = express.Router();

  api.get('/health', (_req, res) => res.json({ ok: true, node: process.version }));

  // Referências
  api.get('/atividades', (_req, res) => res.json(atividades));
  api.get('/estados', (_req, res) => res.json(estados.map(({ uf, nome }) => ({ uf, nome }))));
  api.get('/estados/:uf/municipios', (req, res) => {
    const estado = estados.find((e) => e.uf === req.params.uf.toUpperCase());
    if (!estado) return erro(res, 404, 'Estado não encontrado.');
    res.json(estado.municipios);
  });

  // Estabelecimentos (regularização)
  api.get('/estabelecimentos', (_req, res) => res.json(db().estabelecimentos.map(montarEstabelecimento)));

  api.get('/estabelecimentos/:id', (req, res) => {
    const e = db().estabelecimentos.find((x) => x.id === req.params.id);
    if (!e) return erro(res, 404, 'Estabelecimento não encontrado.');
    res.json(montarEstabelecimento(e));
  });

  api.post('/estabelecimentos', async (req, res) => {
    const { nome, atividadeId, uf, municipio, cnpj } = req.body ?? {};
    const campos = {};
    if (!nome || String(nome).trim().length < 2) campos.nome = 'Informe o nome do negócio.';
    if (!atividades.some((a) => a.id === atividadeId)) campos.atividadeId = 'Selecione a atividade principal.';
    const estado = estados.find((e) => e.uf === uf);
    if (!estado) campos.uf = 'Selecione o estado.';
    else if (!estado.municipios.includes(municipio)) campos.municipio = 'Selecione o município.';
    if (cnpj && !cnpjValido(cnpj)) campos.cnpj = 'CNPJ inválido.';
    if (Object.keys(campos).length) return erro(res, 400, 'Verifique os campos destacados.', campos);

    const novo = {
      id: `${slug(nome)}-${randomUUID().slice(0, 8)}`,
      nome: String(nome).trim(),
      atividadeId,
      uf,
      municipio,
      cnpj: cnpj ? String(cnpj).replace(/\D/g, '') : null,
      exemplo: false,
      criadoEm: new Date().toISOString(),
      checklist: {
        cadastro: 'concluido',
        formalizacao: cnpj ? 'concluido' : 'em-andamento',
        prefeitura: cnpj ? 'em-andamento' : 'a-verificar',
        licencas: 'a-verificar'
      }
    };
    db().estabelecimentos.push(novo);
    await persist();
    res.status(201).json(montarEstabelecimento(novo));
  });

  api.patch('/estabelecimentos/:id/etapas/:etapaId', async (req, res) => {
    const e = db().estabelecimentos.find((x) => x.id === req.params.id);
    if (!e) return erro(res, 404, 'Estabelecimento não encontrado.');
    if (!etapasPadrao.some((x) => x.id === req.params.etapaId)) return erro(res, 404, 'Etapa não encontrada.');
    const { status } = req.body ?? {};
    if (!statusEtapa.includes(status)) return erro(res, 400, `Status deve ser um de: ${statusEtapa.join(', ')}.`);
    e.checklist[req.params.etapaId] = status;
    await persist();
    res.json(montarEstabelecimento(e));
  });

  // Rede de negócios
  api.get('/negocios', (req, res) => {
    const q = normalizar(req.query.q);
    const categoria = req.query.categoria && req.query.categoria !== 'Todos' ? req.query.categoria : null;
    const cidade = req.query.cidade ? normalizar(req.query.cidade) : null;
    const lista = db().negocios.filter((n) => {
      if (categoria && n.categoria !== categoria) return false;
      if (cidade && normalizar(n.cidade) !== cidade) return false;
      if (q) {
        const texto = normalizar([n.nome, n.rotulo, n.descricao, n.categoria, ...(n.tags ?? [])].join(' '));
        if (!q.split(/\s+/).every((p) => texto.includes(p))) return false;
      }
      return true;
    });
    res.json(lista);
  });

  api.get('/negocios/cidades', (_req, res) => {
    const cidades = [...new Set(db().negocios.map((n) => `${n.cidade}, ${n.uf}`))].sort();
    res.json(cidades);
  });

  api.get('/negocios/categorias', (_req, res) => {
    res.json(['Todos', 'Alimentação', 'Fornecedores', 'Serviços', 'Comércio', 'Tecnologia']);
  });

  api.get('/negocios/:id', (req, res) => {
    const n = db().negocios.find((x) => x.id === req.params.id);
    if (!n) return erro(res, 404, 'Negócio não encontrado.');
    res.json(n);
  });

  api.post('/negocios', async (req, res) => {
    const { nome, categoria, rotulo, cidade, uf, descricao } = req.body ?? {};
    const campos = {};
    if (!nome || String(nome).trim().length < 2) campos.nome = 'Informe o nome do negócio.';
    if (!categoria) campos.categoria = 'Selecione a categoria.';
    if (!cidade) campos.cidade = 'Informe a cidade.';
    if (!uf) campos.uf = 'Informe o estado.';
    if (!descricao || String(descricao).trim().length < 10) campos.descricao = 'Descreva o que o negócio oferece (mín. 10 caracteres).';
    if (Object.keys(campos).length) return erro(res, 400, 'Verifique os campos destacados.', campos);

    const novo = {
      id: `${slug(nome)}-${randomUUID().slice(0, 8)}`,
      nome: String(nome).trim(),
      categoria,
      rotulo: rotulo?.trim() || categoria,
      cidade: String(cidade).trim(),
      uf,
      resumo: String(descricao).trim(),
      descricao: String(descricao).trim(),
      imagem: null,
      tags: []
    };
    db().negocios.push(novo);
    await persist();
    res.status(201).json(novo);
  });

  api.post('/negocios/:id/contatos', async (req, res) => {
    const n = db().negocios.find((x) => x.id === req.params.id);
    if (!n) return erro(res, 404, 'Negócio não encontrado.');
    const { nome, email, mensagem } = req.body ?? {};
    const campos = {};
    if (!nome || String(nome).trim().length < 2) campos.nome = 'Informe seu nome.';
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) campos.email = 'Informe um e-mail válido.';
    if (!mensagem || String(mensagem).trim().length < 5) campos.mensagem = 'Escreva uma mensagem.';
    if (Object.keys(campos).length) return erro(res, 400, 'Verifique os campos destacados.', campos);

    const contato = {
      id: randomUUID(),
      negocioId: n.id,
      nome: String(nome).trim(),
      email: String(email).trim(),
      mensagem: String(mensagem).trim(),
      criadoEm: new Date().toISOString()
    };
    db().contatos.push(contato);
    await persist();
    res.status(201).json({ id: contato.id, mensagem: `Mensagem enviada para ${n.nome}.` });
  });

  app.use('/api', api);

  app.use('/api', (_req, res) => erro(res, 404, 'Rota não encontrada.'));
  app.use((err, _req, res, _next) => {
    if (err.type === 'entity.parse.failed') return erro(res, 400, 'JSON inválido.');
    console.error(err);
    erro(res, 500, 'Erro interno do servidor.');
  });

  return app;
}
