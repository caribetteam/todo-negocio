import { ChangeDetectionStrategy, Component, ElementRef, effect, inject, input, output, signal, viewChild } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ApiService, lerErro } from './api.service';
import { Icone } from './icone';
import { Negocio } from './models';

/** Janela modal para enviar mensagem a um negócio da rede. */
@Component({
  selector: 'app-dialogo-contato',
  imports: [ReactiveFormsModule, Icone],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <dialog #dialogo (close)="fechou.emit()" (click)="cliqueFora($event)" aria-labelledby="titulo-contato">
      @if (negocio(); as n) {
        <div class="conteudo">
          <button type="button" class="fechar" (click)="dialogo.close()" aria-label="Fechar"><app-icone nome="fechar" [tamanho]="18" /></button>
          <span class="eyebrow">Entrar em contato</span>
          <h2 id="titulo-contato">{{ n.nome }}</h2>

          @if (sucesso()) {
            <p class="sucesso" role="status">{{ sucesso() }}</p>
            <div class="acoes"><button type="button" class="btn btn-escuro" (click)="dialogo.close()">Fechar</button></div>
          } @else {
            <form [formGroup]="form" (ngSubmit)="enviar(n)" novalidate>
              @if (erro()) {
                <div class="alerta-erro" role="alert">{{ erro() }}</div>
              }
              <div class="campo">
                <label for="c-nome">Seu nome *</label>
                <input id="c-nome" class="input" formControlName="nome" autocomplete="name" [class.invalido]="mostrarErro('nome')" />
                @if (mostrarErro('nome')) {
                  <span class="msg-erro">Informe seu nome.</span>
                }
              </div>
              <div class="campo">
                <label for="c-email">E-mail *</label>
                <input id="c-email" type="email" class="input" formControlName="email" autocomplete="email" [class.invalido]="mostrarErro('email')" />
                @if (mostrarErro('email')) {
                  <span class="msg-erro">Informe um e-mail válido.</span>
                }
              </div>
              <div class="campo">
                <label for="c-msg">Mensagem *</label>
                <textarea id="c-msg" class="textarea" formControlName="mensagem" [placeholder]="'Olá! Tenho interesse em conversar com ' + n.nome + '.'" [class.invalido]="mostrarErro('mensagem')"></textarea>
                @if (mostrarErro('mensagem')) {
                  <span class="msg-erro">Escreva uma mensagem.</span>
                }
              </div>
              <div class="acoes">
                <button type="button" class="btn btn-contorno" (click)="dialogo.close()">Cancelar</button>
                <button type="submit" class="btn btn-teal" [disabled]="enviando()">{{ enviando() ? 'Enviando…' : 'Enviar mensagem' }}</button>
              </div>
            </form>
          }
        </div>
      }
    </dialog>
  `,
  styles: `
    dialog {
      border: 0;
      border-radius: 16px;
      padding: 0;
      width: min(520px, calc(100vw - 32px));
      background: var(--creme);
      color: var(--texto);
      box-shadow: 0 24px 60px rgb(0 0 0 / 25%);
      &::backdrop {
        background: rgb(20 61 53 / 45%);
      }
    }
    .conteudo {
      position: relative;
      padding: 28px;
    }
    h2 {
      font-size: 1.4rem;
      margin-bottom: 18px;
    }
    .fechar {
      position: absolute;
      top: 16px;
      right: 16px;
      background: none;
      border: 0;
      cursor: pointer;
      color: var(--verde-escuro);
      padding: 6px;
      border-radius: 6px;
      &:hover {
        background: var(--menta-2);
      }
    }
    .acoes {
      display: flex;
      justify-content: flex-end;
      gap: 10px;
    }
    .sucesso {
      background: var(--menta);
      border-radius: 8px;
      padding: 14px;
      margin-bottom: 18px;
    }
  `
})
export class DialogoContato {
  private readonly api = inject(ApiService);
  private readonly fb = inject(FormBuilder).nonNullable;
  private readonly dialogo = viewChild.required<ElementRef<HTMLDialogElement>>('dialogo');

  /** Quando recebe um negócio, abre o diálogo. */
  readonly negocio = input<Negocio | null>(null);
  readonly fechou = output<void>();

  protected readonly form = this.fb.group({
    nome: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    mensagem: ['', [Validators.required, Validators.minLength(5)]]
  });
  protected readonly enviando = signal(false);
  protected readonly erro = signal<string | null>(null);
  protected readonly sucesso = signal<string | null>(null);

  constructor() {
    effect(() => {
      const el = this.dialogo().nativeElement;
      if (this.negocio()) {
        this.form.reset();
        this.erro.set(null);
        this.sucesso.set(null);
        if (!el.open) el.showModal();
      } else if (el.open) {
        el.close();
      }
    });
  }

  protected mostrarErro(campo: 'nome' | 'email' | 'mensagem') {
    const c = this.form.controls[campo];
    return c.invalid && c.touched;
  }

  protected cliqueFora(event: MouseEvent) {
    if (event.target === this.dialogo().nativeElement) this.dialogo().nativeElement.close();
  }

  protected enviar(negocio: Negocio) {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.enviando.set(true);
    this.erro.set(null);
    this.api.enviarContato(negocio.id, this.form.getRawValue()).subscribe({
      next: (r) => {
        this.sucesso.set(r.mensagem);
        this.enviando.set(false);
      },
      error: (err) => {
        this.erro.set(lerErro(err).mensagem);
        this.enviando.set(false);
      }
    });
  }
}
