import { ChangeDetectionStrategy, Component, effect, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ApiService, lerErro } from '../../core/api.service';
import { DialogoContato } from '../../core/dialogo-contato';
import { Icone } from '../../core/icone';
import { Negocio } from '../../core/models';

@Component({
  selector: 'app-perfil-negocio',
  imports: [RouterLink, Icone, DialogoContato],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="container pagina">
      <a routerLink="/rede" class="voltar">← Voltar para a rede</a>

      @if (erro()) {
        <div class="alerta-erro" role="alert">{{ erro() }}</div>
      } @else if (negocio(); as n) {
        <article class="card perfil">
          @if (n.imagem) {
            <img class="capa" [src]="n.imagem" [alt]="'Foto ilustrativa de ' + n.nome" />
          }
          <div class="corpo">
            <span class="tag">{{ n.rotulo }}</span>
            <h1 class="titulo-pagina">{{ n.nome }}</h1>
            <p class="local"><app-icone nome="pin" [tamanho]="16" /> {{ n.cidade }}, {{ n.uf }}</p>
            <p class="descricao">{{ n.descricao }}</p>
            @if (n.tags.length) {
              <ul class="tags">
                @for (t of n.tags; track t) {
                  <li>{{ t }}</li>
                }
              </ul>
            }
            <div class="acoes">
              <button type="button" class="btn btn-teal btn-lg" (click)="contatando.set(n)">Entrar em contato</button>
            </div>
            <p class="nota">Perfil ilustrativo</p>
          </div>
        </article>
      } @else {
        <p>Carregando…</p>
      }
    </div>
    <app-dialogo-contato [negocio]="contatando()" (fechou)="contatando.set(null)" />
  `,
  styles: `
    .pagina {
      padding-top: 32px;
      padding-bottom: 64px;
      max-width: 900px;
    }
    .voltar {
      display: inline-block;
      margin-bottom: 18px;
      font-size: 0.9rem;
      font-weight: 600;
      text-decoration: none;
      &:hover {
        text-decoration: underline;
      }
    }
    .perfil {
      overflow: hidden;
      background: var(--branco);
    }
    .capa {
      width: 100%;
      aspect-ratio: 1792 / 768;
      object-fit: cover;
    }
    .corpo {
      padding: 28px;
      display: flex;
      flex-direction: column;
      gap: 12px;
      align-items: flex-start;
    }
    .local {
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .descricao {
      font-size: 1.05rem;
      line-height: 1.6;
    }
    .tags {
      list-style: none;
      padding: 0;
      margin: 0;
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      li {
        font-size: 0.78rem;
        padding: 4px 10px;
        border-radius: 999px;
        background: var(--bege);
      }
    }
    .acoes {
      margin-top: 8px;
    }
    .nota {
      font-size: 0.72rem;
    }
  `
})
export class PerfilNegocio {
  private readonly api = inject(ApiService);

  /** Parâmetro de rota :id. */
  readonly id = input.required<string>();

  protected readonly negocio = signal<Negocio | null>(null);
  protected readonly erro = signal<string | null>(null);
  protected readonly contatando = signal<Negocio | null>(null);

  constructor() {
    effect(() => {
      const id = this.id();
      this.negocio.set(null);
      this.erro.set(null);
      this.api.negocio(id).subscribe({
        next: (n) => this.negocio.set(n),
        error: (err) => this.erro.set(lerErro(err).mensagem)
      });
    });
  }
}
