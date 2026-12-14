// Dados de referência usados nos formulários.

export const atividades = [
  { id: 'comercio-alimentos', nome: 'Comércio de alimentos' },
  { id: 'confeitaria', nome: 'Confeitaria e padaria' },
  { id: 'restaurante', nome: 'Restaurante e lanchonete' },
  { id: 'vestuario', nome: 'Comércio de roupas e acessórios' },
  { id: 'beleza', nome: 'Salão de beleza e estética' },
  { id: 'manutencao-informatica', nome: 'Manutenção de computadores' },
  { id: 'servicos-gerais', nome: 'Prestação de serviços' },
  { id: 'distribuicao', nome: 'Distribuição e atacado' },
  { id: 'artesanato', nome: 'Artesanato' },
  { id: 'oficina-mecanica', nome: 'Oficina mecânica' }
];

export const estados = [
  { uf: 'MG', nome: 'Minas Gerais', municipios: ['Belo Horizonte', 'Contagem', 'Juiz de Fora', 'Uberlândia'] },
  { uf: 'PR', nome: 'Paraná', municipios: ['Curitiba', 'Londrina', 'Maringá', 'Ponta Grossa'] },
  { uf: 'RJ', nome: 'Rio de Janeiro', municipios: ['Niterói', 'Petrópolis', 'Rio de Janeiro', 'São Gonçalo'] },
  { uf: 'RS', nome: 'Rio Grande do Sul', municipios: ['Caxias do Sul', 'Pelotas', 'Porto Alegre', 'Santa Maria'] },
  { uf: 'SC', nome: 'Santa Catarina', municipios: ['Blumenau', 'Florianópolis', 'Joinville', 'Chapecó'] },
  {
    uf: 'SP',
    nome: 'São Paulo',
    municipios: ['Americana', 'Campinas', 'Indaiatuba', 'Jundiaí', 'Ribeirão Preto', 'Santos', 'São Paulo', 'Sorocaba', 'Valinhos', 'Vinhedo']
  }
];

/** Etapas padrão do checklist de regularização. */
export const etapasPadrao = [
  {
    id: 'cadastro',
    titulo: 'Cadastro do estabelecimento',
    descricao: 'Dados básicos do negócio preenchidos.',
    orientacao:
      'Mantenha nome, atividade e endereço do negócio atualizados. Eles são o ponto de partida para consultar as demais etapas.'
  },
  {
    id: 'formalizacao',
    titulo: 'Formalização e CNPJ',
    descricao: 'Identifique o enquadramento e a documentação aplicável.',
    orientacao:
      'Consulte os canais oficiais para verificar qual enquadramento é compatível com sua atividade. Se já tiver CNPJ, reúna o comprovante de inscrição.'
  },
  {
    id: 'prefeitura',
    titulo: 'Consulta à prefeitura',
    descricao: 'Verifique a viabilidade do endereço e exigências locais.',
    orientacao:
      'Faça a consulta de viabilidade junto à prefeitura do seu município para confirmar se a atividade pode funcionar no endereço informado.'
  },
  {
    id: 'licencas',
    titulo: 'Licenças aplicáveis',
    descricao: 'Consulte possíveis exigências para a sua atividade.',
    orientacao:
      'Dependendo da atividade, podem ser exigidos alvará de funcionamento, licença sanitária, vistoria do corpo de bombeiros ou licença ambiental.'
  }
];

export const statusEtapa = ['a-verificar', 'em-andamento', 'concluido'];
