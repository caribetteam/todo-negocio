import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-cabecalho',
  imports: [RouterLink, RouterLinkActive],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header class="cabecalho">
      <div class="container barra">
        <a routerLink="/" class="logo" aria-label="Todo Negócio — página inicial">
          <img src="images/logo.png" alt="Todo Negócio" width="193" height="44" />
        </a>

        <button
          type="button"
          class="menu-toggle"
          [attr.aria-expanded]="aberto()"
          aria-controls="menu-principal"
          (click)="aberto.set(!aberto())"
        >
          <span class="sr-only">Abrir menu</span>
          <span></span><span></span><span></span>
        </button>

        <nav id="menu-principal" class="nav" [class.aberto]="aberto()" (click)="aberto.set(false)">
          <div class="links">
            <a routerLink="/" routerLinkActive="ativo" [routerLinkActiveOptions]="{ exact: true }">Como Funciona</a>
            <a routerLink="/meus-negocios" routerLinkActive="ativo">Meus negócios</a>
            <a routerLink="/regularizacao" routerLinkActive="ativo">Regularização</a>
            <a routerLink="/rede" routerLinkActive="ativo">Rede de negócios</a>
          </div>
          <div class="acoes">
            <a routerLink="/entrar" class="entrar">Entrar</a>
            <a routerLink="/meus-negocios/novo" class="btn btn-escuro">Cadastrar negócio</a>
          </div>
        </nav>
      </div>
    </header>
  `,
  styles: `
    .cabecalho {
      background: var(--creme);
      position: sticky;
      top: 0;
      z-index: 20;
      border-bottom: 1px solid rgb(20 61 53 / 6%);
    }
    .barra {
      display: flex;
      align-items: center;
      gap: 24px;
      min-height: 68px;
    }
    .logo {
      flex-shrink: 0;
    }
    .logo img {
      height: 44px;
      width: auto;
    }
    .nav {
      flex: 1;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 24px;
    }
    .links {
      flex: 1;
      display: flex;
      justify-content: center;
      gap: 28px;
      a {
        text-decoration: none;
        font-size: 0.875rem;
        font-weight: 500;
        padding: 10px 16px;
        border-radius: var(--raio-sm);
        background: var(--branco);
        transition: background-color 0.15s;
        &:hover {
          background: var(--menta-2);
        }
        &.ativo {
          background: var(--menta);
        }
      }
    }
    .acoes {
      display: flex;
      align-items: center;
      gap: 16px;
    }
    .entrar {
      text-decoration: none;
      font-size: 0.875rem;
      font-weight: 500;
      &:hover {
        text-decoration: underline;
      }
    }
    .menu-toggle {
      display: none;
      margin-left: auto;
      background: none;
      border: 0;
      padding: 8px;
      cursor: pointer;
      flex-direction: column;
      gap: 5px;
      span:not(.sr-only) {
        display: block;
        width: 22px;
        height: 2px;
        background: var(--verde-escuro);
        border-radius: 2px;
      }
    }
    @media (max-width: 1080px) {
      .links {
        gap: 8px;
      }
    }
    @media (max-width: 900px) {
      .menu-toggle {
        display: flex;
      }
      .nav {
        display: none;
        position: absolute;
        top: 68px;
        left: 0;
        right: 0;
        background: var(--creme);
        flex-direction: column;
        align-items: stretch;
        padding: 16px 24px 24px;
        border-bottom: 1px solid var(--borda);
        &.aberto {
          display: flex;
        }
      }
      .links {
        flex-direction: column;
        gap: 6px;
      }
      .acoes {
        justify-content: space-between;
      }
    }
  `
})
export class Cabecalho {
  protected readonly aberto = signal(false);
}
