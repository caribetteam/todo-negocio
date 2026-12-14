export type StatusEtapa = 'a-verificar' | 'em-andamento' | 'concluido';

export interface Etapa {
  id: string;
  titulo: string;
  descricao: string;
  orientacao: string;
  status: StatusEtapa;
}

export interface Estabelecimento {
  id: string;
  nome: string;
  atividadeId: string;
  atividade: string;
  uf: string;
  municipio: string;
  cnpj: string | null;
  exemplo: boolean;
  etapas: Etapa[];
  progresso: { concluidas: number; total: number };
  proximoPassoId: string | null;
}

export interface NovoEstabelecimento {
  nome: string;
  atividadeId: string;
  uf: string;
  municipio: string;
  cnpj?: string | null;
}

export interface Negocio {
  id: string;
  nome: string;
  categoria: string;
  rotulo: string;
  cidade: string;
  uf: string;
  resumo: string;
  descricao: string;
  imagem: string | null;
  tags: string[];
}

export interface NovoNegocio {
  nome: string;
  categoria: string;
  rotulo?: string;
  cidade: string;
  uf: string;
  descricao: string;
}

export interface Contato {
  nome: string;
  email: string;
  mensagem: string;
}

export interface Atividade {
  id: string;
  nome: string;
}

export interface Estado {
  uf: string;
  nome: string;
}

/** Corpo de erro devolvido pela API. */
export interface ErroApi {
  mensagem: string;
  campos?: Record<string, string>;
}
