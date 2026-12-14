import { ChangeDetectionStrategy, Component, input } from '@angular/core';

export type NomeIcone = 'seta' | 'check' | 'relogio' | 'documento' | 'rede' | 'arquivo-check' | 'busca' | 'pin' | 'chevron' | 'fechar';

/** Ícones de traço simples (estilo do layout). */
@Component({
  selector: 'app-icone',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true', style: 'display:inline-flex' },
  template: `
    <svg
      [attr.width]="tamanho()"
      [attr.height]="tamanho()"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.8"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      @switch (nome()) {
        @case ('seta') {
          <path d="M5 12h14M13 6l6 6-6 6" />
        }
        @case ('check') {
          <path d="M5 12.5l4.5 4.5L19 7.5" />
        }
        @case ('relogio') {
          <circle cx="12" cy="12" r="8.5" />
          <path d="M12 7.5V12l3 2" />
        }
        @case ('documento') {
          <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
          <path d="M14 3v5h5M9 13h6M9 17h6" />
        }
        @case ('arquivo-check') {
          <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
          <path d="M14 3v5h5M9.5 14.5l2 2 3.5-4" />
        }
        @case ('rede') {
          <circle cx="12" cy="12" r="2.5" />
          <circle cx="12" cy="4.5" r="1.8" />
          <circle cx="12" cy="19.5" r="1.8" />
          <circle cx="4.5" cy="12" r="1.8" />
          <circle cx="19.5" cy="12" r="1.8" />
          <path d="M12 6.3v3.2M12 14.5v3.2M6.3 12h3.2M14.5 12h3.2" />
        }
        @case ('busca') {
          <circle cx="11" cy="11" r="6.5" />
          <path d="M20 20l-4.2-4.2" />
        }
        @case ('pin') {
          <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z" />
          <circle cx="12" cy="10" r="2.3" />
        }
        @case ('chevron') {
          <path d="M6 9l6 6 6-6" />
        }
        @case ('fechar') {
          <path d="M6 6l12 12M18 6L6 18" />
        }
      }
    </svg>
  `
})
export class Icone {
  readonly nome = input.required<NomeIcone>();
  readonly tamanho = input(16);
}
