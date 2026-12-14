import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { catchError, map, of } from 'rxjs';
import { ApiService, lerErro } from '../../core/api.service';
import { Icone } from '../../core/icone';
import { Estado } from '../../core/models';

@Component({
  selector: 'app-divulgar',
  imports: [ReactiveFormsModule, RouterLink, Icone],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="container pagina">
      <span class="eyebrow">Rede de negócios / Divulgar</span>
      <h1 class="titulo-pagina">Divulgue seu negócio</h1>
      <p class="subtitulo">Apareça para fornecedores, clientes e parceiros da rede.</p>

      <form class="card formulario" [formGroup]="form" (ngSubmit)="enviar()" novalidate>
        @if (erro()) {
          <div class="alerta-erro" role="alert">{{ erro() }}</div>
        }
        <div class="campo">
          <label for="d-nome">Nome do negócio *</label>
          <input id="d-nome" class="input" formControlName="nome" [class.invalido]="inv('nome')" />
          @if (inv('nome')) {
            <span class="msg-erro">Informe o nome do negócio.</span>
          }
        </div>
        <div class="linha">
          <div class="campo">
            <label for="d-cat">Categoria *</label>
            <select id="d-cat" class="select" formControlName="categoria" [class.invalido]="inv('categoria')">
              <option value="" disabled>Selecione</option>
              @for (c of categorias(); track c) {
                <option [value]="c">{{ c }}</option>
              }
            </select>
            @if (inv('categoria')) {
              <span class="msg-erro">Selecione a categoria.</span>
            }
          </div>
          <div class="campo">
            <label for="d-rot">Rótulo (opcional)</label>
            <input id="d-rot" class="input" formControlName="rotulo" placeholder="Ex.: Confeitaria" />
          </div>
        </div>
        <div class="linha">
          <div class="campo">
            <label for="d-cid">Cidade *</label>
            <input id="d-cid" class="input" formControlName="cidade" [class.invalido]="inv('cidade')" />
            @if (inv('cidade')) {
              <span class="msg-erro">Informe a cidade.</span>
            }
          </div>
          <div class="campo">
            <label for="d-uf">Estado *</label>
            <select id="d-uf" class="select" formControlName="uf" [class.invalido]="inv('uf')">
              <option value="" disabled>Selecione</option>
              @for (e of estados(); track e.uf) {
                <option [value]="e.uf">{{ e.nome }}</option>
              }
            </select>
            @if (inv('uf')) {
              <span class="msg-erro">Selecione o estado.</span>
            }
          </div>
        </div>
        <div class="campo">
          <label for="d-desc">O que seu negócio oferece? *</label>
          <textarea id="d-desc" class="textarea" formControlName="descricao" [class.invalido]="inv('descricao')"></textarea>
          @if (inv('descricao')) {
            <span class="msg-erro">Descreva em pelo menos 10 caracteres.</span>
          }
        </div>
        <div class="acoes">
          <a routerLink="/rede" class="btn btn-contorno btn-lg">Cancelar</a>
          <button type="submit" class="btn btn-escuro btn-lg" [disabled]="enviando()">
            {{ enviando() ? 'Publicando…' : 'Divulgar negócio' }} <app-icone nome="seta" [tamanho]="14" />
          </button>
        </div>
      </form>
    </div>
  `,
  styles: `
    .pagina {
      padding-top: 40px;
      padding-bottom: 64px;
      max-width: 820px;
    }
    .formulario {
      margin-top: 26px;
      padding: 30px;
    }
    .linha {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;
    }
    .acoes {
      display: flex;
      justify-content: flex-end;
      gap: 12px;
      flex-wrap: wrap;
    }
    @media (max-width: 560px) {
      .formulario {
        padding: 22px 18px;
      }
      .linha {
        grid-template-columns: 1fr;
        gap: 0;
      }
    }
  `
})
export class Divulgar {
  private readonly api = inject(ApiService);
  private readonly router = inject(Router);
  private readonly fb = inject(FormBuilder).nonNullable;

  protected readonly categorias = toSignal(
    this.api.categorias().pipe(
      map((l) => l.filter((c) => c !== 'Todos')),
      catchError(() => of([] as string[]))
    ),
    { initialValue: [] }
  );
  protected readonly estados = toSignal(this.api.estados().pipe(catchError(() => of([] as Estado[]))), { initialValue: [] });

  protected readonly form = this.fb.group({
    nome: ['', [Validators.required, Validators.minLength(2)]],
    categoria: ['', Validators.required],
    rotulo: [''],
    cidade: ['', Validators.required],
    uf: ['', Validators.required],
    descricao: ['', [Validators.required, Validators.minLength(10)]]
  });
  protected readonly enviando = signal(false);
  protected readonly erro = signal<string | null>(null);

  protected inv(campo: keyof typeof this.form.controls) {
    const c = this.form.controls[campo];
    return c.invalid && c.touched;
  }

  protected enviar() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.enviando.set(true);
    this.erro.set(null);
    this.api.divulgarNegocio(this.form.getRawValue()).subscribe({
      next: (n) => this.router.navigate(['/rede', n.id]),
      error: (err) => {
        this.erro.set(lerErro(err).mensagem);
        this.enviando.set(false);
      }
    });
  }
}
