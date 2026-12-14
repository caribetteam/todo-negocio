import { HttpClient, HttpErrorResponse, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import {
  Atividade,
  Contato,
  ErroApi,
  Estabelecimento,
  Estado,
  Negocio,
  NovoEstabelecimento,
  NovoNegocio,
  StatusEtapa
} from './models';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private readonly http = inject(HttpClient);
  private readonly base = '/api';

  atividades() {
    return this.http.get<Atividade[]>(`${this.base}/atividades`);
  }

  estados() {
    return this.http.get<Estado[]>(`${this.base}/estados`);
  }

  municipios(uf: string) {
    return this.http.get<string[]>(`${this.base}/estados/${uf}/municipios`);
  }

  estabelecimentos() {
    return this.http.get<Estabelecimento[]>(`${this.base}/estabelecimentos`);
  }

  criarEstabelecimento(dados: NovoEstabelecimento) {
    return this.http.post<Estabelecimento>(`${this.base}/estabelecimentos`, dados);
  }

  atualizarEtapa(estabelecimentoId: string, etapaId: string, status: StatusEtapa) {
    return this.http.patch<Estabelecimento>(`${this.base}/estabelecimentos/${estabelecimentoId}/etapas/${etapaId}`, { status });
  }

  negocios(filtro: { q?: string; categoria?: string; cidade?: string } = {}) {
    let params = new HttpParams();
    for (const [k, v] of Object.entries(filtro)) if (v) params = params.set(k, v);
    return this.http.get<Negocio[]>(`${this.base}/negocios`, { params });
  }

  negocio(id: string) {
    return this.http.get<Negocio>(`${this.base}/negocios/${id}`);
  }

  cidadesDaRede() {
    return this.http.get<string[]>(`${this.base}/negocios/cidades`);
  }

  categorias() {
    return this.http.get<string[]>(`${this.base}/negocios/categorias`);
  }

  divulgarNegocio(dados: NovoNegocio) {
    return this.http.post<Negocio>(`${this.base}/negocios`, dados);
  }

  enviarContato(negocioId: string, contato: Contato) {
    return this.http.post<{ id: string; mensagem: string }>(`${this.base}/negocios/${negocioId}/contatos`, contato);
  }
}

/** Extrai mensagem e erros por campo de uma resposta de erro da API. */
export function lerErro(err: unknown): ErroApi {
  if (err instanceof HttpErrorResponse) {
    if (err.status === 0) return { mensagem: 'Não foi possível conectar ao servidor. Verifique se a API está rodando.' };
    if (err.error && typeof err.error === 'object' && 'mensagem' in err.error) return err.error as ErroApi;
  }
  return { mensagem: 'Algo deu errado. Tente novamente.' };
}
