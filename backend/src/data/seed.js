// Dados iniciais (perfis ilustrativos) gravados no banco na primeira execução.

export const seed = {
  negocios: [
    {
      id: 'sabor-de-bairro',
      nome: 'Sabor de Bairro',
      categoria: 'Alimentação',
      rotulo: 'Confeitaria',
      cidade: 'Campinas',
      uf: 'SP',
      resumo: 'Bolos e doces artesanais sob encomenda.',
      descricao: 'Bolos, doces e kits para encomendas, eventos e revenda.',
      imagem: 'images/confeitaria.webp',
      tags: ['bolos', 'doces', 'encomendas', 'eventos', 'revenda']
    },
    {
      id: 'raiz-e-grao',
      nome: 'Raiz & Grão',
      categoria: 'Fornecedores',
      rotulo: 'Fornecedor',
      cidade: 'Valinhos',
      uf: 'SP',
      resumo: 'Grãos, farinhas e ingredientes para o seu negócio.',
      descricao: 'Grãos, farinhas e ingredientes para cafeterias, mercados e confeitarias.',
      imagem: 'images/graos.webp',
      tags: ['grãos', 'farinhas', 'ingredientes', 'atacado']
    },
    {
      id: 'oficina-digital',
      nome: 'Oficina Digital',
      categoria: 'Serviços',
      rotulo: 'Serviços',
      cidade: 'Campinas',
      uf: 'SP',
      resumo: 'Manutenção de computadores para pequenos negócios.',
      descricao: 'Manutenção de computadores e suporte para pequenos negócios.',
      imagem: 'images/oficina.webp',
      tags: ['computadores', 'manutenção', 'suporte', 'tecnologia']
    }
  ],
  estabelecimentos: [
    {
      id: 'mercadinho-boa-esquina',
      nome: 'Mercadinho Boa Esquina',
      atividadeId: 'comercio-alimentos',
      uf: 'SP',
      municipio: 'Campinas',
      cnpj: null,
      exemplo: true,
      criadoEm: '2026-01-01T00:00:00.000Z',
      checklist: {
        cadastro: 'concluido',
        formalizacao: 'em-andamento',
        prefeitura: 'a-verificar',
        licencas: 'a-verificar'
      }
    }
  ],
  contatos: []
};
