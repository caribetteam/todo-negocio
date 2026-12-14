import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Cabecalho } from './layout/cabecalho';
import { Rodape } from './layout/rodape';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Cabecalho, Rodape],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-cabecalho />
    <main>
      <router-outlet />
    </main>
    <app-rodape />
  `,
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      min-height: 100vh;
    }
    main {
      flex: 1;
      background: var(--bege);
    }
  `
})
export class App {}
