import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Icone } from './icone';
import { Negocio } from './models';

/** Cartão de negócio. "compacto" é usado na página inicial; "completo" na Rede de negócios. */
@Component({
  selector: 'app-cartao-negocio',
  imports: [RouterLink, Icone],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <article class="cartao" [class.completo]="variante() === 'completo'">
      <div class="foto">
        @if (negocio().imagem) {
          <img [src]="negocio().imagem" [alt]="'Foto ilustrativa de ' + negocio().nome" loading="lazy" />
        } @else {
          <div class="sem-foto" aria-hidden="true">{{ negocio().nome.charAt(0) }}</div>
        }
      </div>
      <div class="corpo">
        @if (variante() === 'compacto') {
          <span class="rotulo">{{ negocio().rotulo }}</span>
          <h3>{{ negocio().nome }}</h3>
          <p>{{ negocio().resumo }}</p>
        } @else {
          <span class="tag">{{ negocio().rotulo }}</span>
          <h3>{{ negocio().nome }}</h3>
          <p class="local"><app-icone nome="pin" [tamanho]="15" /> {{ negocio().cidade }}, {{ negocio().uf }}</p>
          <p>{{ negocio().descricao }}</p>
          <div class="acoes">
            <a class="btn btn-contorno" [routerLink]="['/rede', negocio().id]">Ver perfil <app-icone nome="seta" [tamanho]="14" /></a>
            <button type="button" class="btn btn-teal" (click)="contatar.emit(negocio())">Entrar em contato</button>
          </div>
        }
      </div>
    </article>
  `,
  styles: `
    :host {
      display: block;
    }
    .cartao {
      height: 100%;
      background: var(--branco);
      border-radius: 14px;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      box-shadow: var(--sombra);
    }
    .cartao.completo {
      border: 1px solid var(--borda);
    }
    .foto {
      aspect-ratio: 1792 / 768;
      background: var(--menta-2);
      img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
    }
    .completo .foto {
      aspect-ratio: 385 / 166;
    }
    .sem-foto {
      height: 100%;
      display: grid;
      place-items: center;
      font-family: var(--fonte-titulo);
      font-weight: 800;
      font-size: 3rem;
      color: var(--teal);
    }
    .corpo {
      padding: 18px 14px 22px;
      display: flex;
      flex-direction: column;
      gap: 6px;
      flex: 1;
    }
    .completo .corpo {
      padding: 20px 20px 20px;
      gap: 10px;
    }
    .rotulo {
      font-size: 0.66rem;
      font-weight: 700;
      letter-spacing: 0.1em;
      text-transform: uppercase;
    }
    .tag {
      align-self: flex-start;
    }
    h3 {
      font-size: 1.15rem;
      font-weight: 700;
    }
    .completo h3 {
      font-size: 1.35rem;
    }
    p {
      font-size: 0.8rem;
      color: var(--texto-suave);
    }
    .completo p {
      font-size: 0.9rem;
    }
    .local {
      display: flex;
      align-items: center;
      gap: 6px;
      color: var(--verde-escuro) !important;
    }
    .acoes {
      display: flex;
      gap: 10px;
      margin-top: auto;
      padding-top: 10px;
      flex-wrap: wrap;
    }
  `
})
export class CartaoNegocio {
  readonly negocio = input.required<Negocio>();
  readonly variante = input<'compacto' | 'completo'>('compacto');
  readonly contatar = output<Negocio>();
}
