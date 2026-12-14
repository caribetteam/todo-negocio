import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { catchError, of } from 'rxjs';
import { ApiService, lerErro } from '../../core/api.service';
import { CartaoNegocio } from '../../core/cartao-negocio';
import { DialogoContato } from '../../core/dialogo-contato';
import { Icone } from '../../core/icone';
import { Negocio } from '../../core/models';

@Component({
  selector: 'app-rede',
  imports: [FormsModule, RouterLink, Icone, CartaoNegocio, DialogoContato],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './rede.html',
  styleUrl: './rede.scss'
})
export class Rede {
  private readonly api = inject(ApiService);

  protected readonly categorias = toSignal(this.api.categorias().pipe(catchError(() => of(['Todos']))), { initialValue: ['Todos'] });
  protected readonly cidades = toSignal(this.api.cidadesDaRede().pipe(catchError(() => of([] as string[]))), { initialValue: [] });

  protected busca = '';
  protected cidade = '';
  protected readonly categoria = signal('Todos');

  protected readonly negocios = signal<Negocio[]>([]);
  protected readonly carregando = signal(true);
  protected readonly erro = signal<string | null>(null);
  protected readonly contatando = signal<Negocio | null>(null);

  constructor() {
    this.pesquisar();
  }

  protected escolherCategoria(c: string) {
    this.categoria.set(c);
    this.pesquisar();
  }

  private requisicao = 0;

  protected pesquisar() {
    // Ignora respostas de buscas antigas que cheguem fora de ordem.
    const id = ++this.requisicao;
    this.carregando.set(true);
    this.erro.set(null);
    this.api
      .negocios({
        q: this.busca.trim(),
        categoria: this.categoria(),
        // "Campinas, SP" -> "Campinas"
        cidade: this.cidade.split(',')[0]
      })
      .subscribe({
        next: (lista) => {
          if (id !== this.requisicao) return;
          this.negocios.set(lista);
          this.carregando.set(false);
        },
        error: (err) => {
          if (id !== this.requisicao) return;
          this.erro.set(lerErro(err).mensagem);
          this.negocios.set([]);
          this.carregando.set(false);
        }
      });
  }
}
