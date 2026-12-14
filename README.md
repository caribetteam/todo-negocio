# Todo Negócio

Plataforma para pequenos negócios: regularização do estabelecimento e rede de negócios.
Implementação do layout do Figma (`Todo negocio (cópia).pdf`) em **Angular 21** + **Node 24 LTS** (Express 5).

## Requisitos

- Node **24.24.0** (LTS "Krypton", veja `.nvmrc`). Qualquer 24.x funciona; use a mais recente da linha 24 pelas correções de segurança.
- npm 11

## Como rodar

```bash
npm install        # instala raiz, backend e frontend
npm run dev        # API em :3000 e Angular em :4200 (com proxy /api)
```

Abra http://localhost:4200.

Produção (um único servidor Node servindo API + Angular compilado):

```bash
npm run build
npm start          # http://localhost:3000
```

Testes da API: `npm test`.

## Estrutura

```
backend/            API Node + Express 5 (ESM)
  src/app.js        rotas /api
  src/db.js         persistência em arquivo JSON (backend/storage/db.json)
  src/data/         dados de referência e perfis ilustrativos
  test/             testes (node:test)
frontend/           Angular 21 (standalone, signals, zoneless)
  src/app/layout/   cabeçalho e rodapé
  src/app/pages/    inicio, regularizacao, cadastro-estabelecimento, rede,
                    perfil-negocio, divulgar, entrar, nao-encontrada
  src/app/core/     serviço de API, modelos, componentes compartilhados
  public/images/    logo e fotos extraídas do PDF
```

## Telas

| Rota | Tela do PDF |
| --- | --- |
| `/` | Como Funciona (página inicial) |
| `/regularizacao` | Regularização do negócio (checklist) |
| `/meus-negocios/novo` | Cadastre seu estabelecimento |
| `/rede` | Rede de negócios (busca, filtros, contato) |
| `/rede/:id`, `/rede/divulgar` | Extras: perfil do negócio e divulgação |

## API

| Método | Rota | Descrição |
| --- | --- | --- |
| GET | `/api/atividades` | Atividades principais |
| GET | `/api/estados`, `/api/estados/:uf/municipios` | Estados e municípios |
| GET / POST | `/api/estabelecimentos` | Lista / cadastra estabelecimento |
| GET | `/api/estabelecimentos/:id` | Estabelecimento com checklist e progresso |
| PATCH | `/api/estabelecimentos/:id/etapas/:etapaId` | Atualiza status (`a-verificar`, `em-andamento`, `concluido`) |
| GET / POST | `/api/negocios?q=&categoria=&cidade=` | Busca / divulga negócio |
| GET | `/api/negocios/:id` | Perfil |
| POST | `/api/negocios/:id/contatos` | Envia mensagem a um negócio |

## Observações

- Os dados ficam em `backend/storage/db.json` (criado na primeira execução). Apague o arquivo para voltar aos dados iniciais.
- Login ("Entrar") ainda não está implementado.
- A lista de estados/municípios é reduzida; para produção, integre com a API do IBGE.
