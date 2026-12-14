import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { catchError, of, switchMap } from 'rxjs';
import { ApiService, lerErro } from '../../core/api.service';
import { mascararCnpj, validadorCnpj } from '../../core/cnpj';
import { Icone } from '../../core/icone';
import { Atividade, Estado } from '../../core/models';

@Component({
  selector: 'app-cadastro-estabelecimento',
  imports: [ReactiveFormsModule, RouterLink, Icone],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './cadastro-estabelecimento.html',
  styleUrl: './cadastro-estabelecimento.scss'
})
export class CadastroEstabelecimento {
  private readonly api = inject(ApiService);
  private readonly router = inject(Router);
  private readonly fb = inject(FormBuilder).nonNullable;

  protected readonly form = this.fb.group({
    nome: ['', [Validators.required, Validators.minLength(2)]],
    atividadeId: ['', Validators.required],
    uf: ['', Validators.required],
    municipio: [{ value: '', disabled: true }, Validators.required],
    cnpj: ['', validadorCnpj]
  });

  protected readonly atividades = toSignal(this.api.atividades().pipe(catchError(() => of([] as Atividade[]))), { initialValue: [] });
  protected readonly estados = toSignal(this.api.estados().pipe(catchError(() => of([] as Estado[]))), { initialValue: [] });
  protected readonly municipios = signal<string[]>([]);
  protected readonly enviando = signal(false);
  protected readonly erroGeral = signal<string | null>(null);
  protected readonly errosServidor = signal<Record<string, string>>({});

  constructor() {
    const municipio = this.form.controls.municipio;
    this.form.controls.uf.valueChanges
      .pipe(
        switchMap((uf) => {
          municipio.reset('');
          municipio.disable();
          this.municipios.set([]);
          return uf ? this.api.municipios(uf).pipe(catchError(() => of([] as string[]))) : of([] as string[]);
        }),
        takeUntilDestroyed()
      )
      .subscribe((lista) => {
        this.municipios.set(lista);
        if (lista.length) municipio.enable();
      });
  }

  protected aoDigitarCnpj(event: Event) {
    const el = event.target as HTMLInputElement;
    const mascarado = mascararCnpj(el.value);
    this.form.controls.cnpj.setValue(mascarado);
  }

  protected invalido(campo: keyof typeof this.form.controls) {
    const c = this.form.controls[campo];
    return (c.invalid && (c.touched || c.dirty)) || !!this.errosServidor()[campo];
  }

  protected enviar() {
    this.erroGeral.set(null);
    this.errosServidor.set({});
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.enviando.set(true);
    const v = this.form.getRawValue();
    this.api.criarEstabelecimento({ ...v, nome: v.nome.trim(), cnpj: v.cnpj || null }).subscribe({
      next: (e) => this.router.navigate(['/regularizacao'], { queryParams: { estabelecimento: e.id } }),
      error: (err) => {
        const erro = lerErro(err);
        this.erroGeral.set(erro.mensagem);
        this.errosServidor.set(erro.campos ?? {});
        this.enviando.set(false);
      }
    });
  }
}
