import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-rodape',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <footer class="rodape">
      <div class="container linha">
        <a routerLink="/" class="marca">Todo Negócio</a>
        <nav class="links" aria-label="Rodapé">
          <a routerLink="/regularizacao">Regularização</a>
          <span aria-hidden="true">·</span>
          <a routerLink="/rede">Rede de negócios</a>
        </nav>
        <p class="frase">Para quem faz o pequeno negócio acontecer.</p>
      </div>
    </footer>
  `,
  styles: `
    .rodape {
      background: var(--verde-escuro);
      color: var(--branco);
    }
    .linha {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      min-height: 76px;
      flex-wrap: wrap;
      padding-top: 16px;
      padding-bottom: 16px;
    }
    .marca {
      font-family: var(--fonte-titulo);
      font-weight: 800;
      font-size: 1.1rem;
      text-decoration: none;
    }
    .links {
      display: flex;
      gap: 8px;
      font-size: 0.82rem;
      a {
        text-decoration: none;
        &:hover {
          text-decoration: underline;
        }
      }
    }
    .frase {
      font-size: 0.82rem;
      opacity: 0.9;
    }
  `
})
export class Rodape {}
