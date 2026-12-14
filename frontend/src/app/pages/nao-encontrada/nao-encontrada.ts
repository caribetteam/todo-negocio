import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-nao-encontrada',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="container pagina">
      <span class="eyebrow">Erro 404</span>
      <h1 class="titulo-pagina">Página não encontrada</h1>
      <p class="subtitulo">O endereço acessado não existe ou foi movido.</p>
      <a routerLink="/" class="btn btn-escuro btn-lg">Voltar ao início</a>
    </div>
  `,
  styles: `
    .pagina {
      padding-top: 72px;
      padding-bottom: 96px;
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 12px;
    }
  `
})
export class NaoEncontrada {}
