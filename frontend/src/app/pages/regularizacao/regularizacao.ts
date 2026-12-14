import { ChangeDetectionStrategy, Component, computed, effect, inject, input, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ApiService, lerErro } from '../../core/api.service';
import { Icone, NomeIcone } from '../../core/icone';
import { Estabelecimento, Etapa, StatusEtapa } from '../../core/models';

const ROTULO_STATUS: Record<StatusEtapa, string> = {
  concluido: 'Concluído',
  'em-andamento': 'Em andamento',
  'a-verificar': 'A verificar'
};

const ICONE_STATUS: Record<StatusEtapa, NomeIcone> = {
  concluido: 'check',
  'em-andamento': 'relogio',
  'a-verificar': 'documento'
};

@Component({
  selector: 'app-regularizacao',
  imports: [RouterLink, Icone],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './regularizacao.html',
  styleUrl: './regularizacao.scss',
  host: { '(document:keydown.escape)': 'menuAberto.set(false)' }
})
export class Regularizacao {
  private readonly api = inject(ApiService);
  private readonly router = inject(Router);

  /** Vem da query string (?estabelecimento=id). */
  readonly estabelecimento = input<string>();

  protected readonly lista = signal<Estabelecimento[]>([]);
  protected readonly carregando = signal(true);
  protected readonly erro = signal<string | null>(null);
  protected readonly menuAberto = signal(false);
  protected readonly etapaSelecionadaId = signal<string | null>(null);
  protected readonly orientacaoAberta = signal(false);
  protected readonly salvando = signal(false);

  protected readonly rotuloStatus = ROTULO_STATUS;
  protected readonly iconeStatus = ICONE_STATUS;
  protected readonly opcoesStatus: StatusEtapa[] = ['a-verificar', 'em-andamento', 'concluido'];

  protected readonly atual = computed(() => {
    const lista = this.lista();
    return lista.find((e) => e.id === this.estabelecimento()) ?? lista.find((e) => !e.exemplo) ?? lista[0] ?? null;
  });

  private readonly atualId = computed(() => this.atual()?.id ?? null);

  protected readonly etapaSelecionada = computed<Etapa | null>(() => {
    const e = this.atual();
    if (!e) return null;
    const id = this.etapaSelecionadaId() ?? e.proximoPassoId;
    return e.etapas.find((x) => x.id === id) ?? e.etapas[e.etapas.length - 1];
  });

  protected readonly ehProximoPasso = computed(() => this.etapaSelecionada()?.id === this.atual()?.proximoPassoId);

  protected readonly percentual = computed(() => {
    const p = this.atual()?.progresso;
    return p && p.total ? Math.round((p.concluidas / p.total) * 100) : 0;
  });

  constructor() {
    this.api.estabelecimentos().subscribe({
      next: (lista) => {
        this.lista.set(lista);
        this.carregando.set(false);
      },
      error: (err) => {
        this.erro.set(lerErro(err).mensagem);
        this.carregando.set(false);
      }
    });

    // Ao trocar de estabelecimento, volta para o próximo passo dele.
    effect(() => {
      this.atualId();
      this.etapaSelecionadaId.set(null);
      this.orientacaoAberta.set(false);
    });
  }

  protected escolher(id: string) {
    this.menuAberto.set(false);
    this.router.navigate([], { queryParams: { estabelecimento: id }, replaceUrl: true });
  }

  protected selecionarEtapa(etapa: Etapa) {
    this.etapaSelecionadaId.set(etapa.id);
    this.orientacaoAberta.set(false);
  }

  protected mudarStatus(status: StatusEtapa) {
    const e = this.atual();
    const etapa = this.etapaSelecionada();
    if (!e || !etapa || etapa.status === status) return;
    this.salvando.set(true);
    this.api.atualizarEtapa(e.id, etapa.id, status).subscribe({
      next: (atualizado) => {
        this.lista.update((l) => l.map((x) => (x.id === atualizado.id ? atualizado : x)));
        this.salvando.set(false);
      },
      error: (err) => {
        this.erro.set(lerErro(err).mensagem);
        this.salvando.set(false);
      }
    });
  }
}
