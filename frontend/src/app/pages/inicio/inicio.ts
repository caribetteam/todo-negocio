import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { catchError, of } from 'rxjs';
import { ApiService } from '../../core/api.service';
import { CartaoNegocio } from '../../core/cartao-negocio';
import { Icone } from '../../core/icone';
import { Negocio } from '../../core/models';

@Component({
  selector: 'app-inicio',
  imports: [RouterLink, Icone, CartaoNegocio],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './inicio.html',
  styleUrl: './inicio.scss'
})
export class Inicio {
  private readonly api = inject(ApiService);

  protected readonly passos = [
    { numero: '01', titulo: 'Cadastre o estabelecimento', texto: 'Conte o que seu negócio faz e em qual município ele funciona.' },
    { numero: '02', titulo: 'Confira o checklist', texto: 'Veja os documentos e as etapas que podem se aplicar à sua atividade.' },
    { numero: '03', titulo: 'Resolva as pendências', texto: 'Acompanhe seu progresso e consulte orientações para cada item.' }
  ];

  protected readonly negocios = toSignal(this.api.negocios().pipe(catchError(() => of([] as Negocio[]))), {
    initialValue: [] as Negocio[]
  });
}
