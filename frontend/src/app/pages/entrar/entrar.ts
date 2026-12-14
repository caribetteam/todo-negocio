import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

/** Login ainda não implementado: página informativa. */
@Component({
  selector: 'app-entrar',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="container pagina">
      <div class="card caixa">
        <span class="eyebrow">Área do empreendedor</span>
        <h1 class="titulo-secao">Entrar</h1>
        <p>O acesso com conta ainda não está disponível nesta versão. Enquanto isso, você pode cadastrar e acompanhar seus estabelecimentos normalmente.</p>
        <div class="acoes">
          <a routerLink="/regularizacao" class="btn btn-escuro">Ver meus negócios</a>
          <a routerLink="/meus-negocios/novo" class="btn btn-contorno">Cadastrar negócio</a>
        </div>
      </div>
    </div>
  `,
  styles: `
    .pagina {
      padding-top: 64px;
      padding-bottom: 80px;
      max-width: 560px;
    }
    .caixa {
      padding: 32px;
      display: flex;
      flex-direction: column;
      gap: 14px;
    }
    .acoes {
      display: flex;
      gap: 10px;
      flex-wrap: wrap;
      margin-top: 6px;
    }
  `
})
export class Entrar {}
