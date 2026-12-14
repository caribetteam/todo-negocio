import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', title: 'Todo Negócio — Negócio em dia, portas abertas', loadComponent: () => import('./pages/inicio/inicio').then((m) => m.Inicio) },
  { path: 'regularizacao', title: 'Regularização do negócio · Todo Negócio', loadComponent: () => import('./pages/regularizacao/regularizacao').then((m) => m.Regularizacao) },
  { path: 'meus-negocios', pathMatch: 'full', redirectTo: 'regularizacao' },
  { path: 'meus-negocios/novo', title: 'Cadastre seu estabelecimento · Todo Negócio', loadComponent: () => import('./pages/cadastro-estabelecimento/cadastro-estabelecimento').then((m) => m.CadastroEstabelecimento) },
  { path: 'rede', title: 'Rede de negócios · Todo Negócio', loadComponent: () => import('./pages/rede/rede').then((m) => m.Rede) },
  { path: 'rede/divulgar', title: 'Divulgar meu negócio · Todo Negócio', loadComponent: () => import('./pages/divulgar/divulgar').then((m) => m.Divulgar) },
  { path: 'rede/:id', title: 'Perfil do negócio · Todo Negócio', loadComponent: () => import('./pages/perfil-negocio/perfil-negocio').then((m) => m.PerfilNegocio) },
  { path: 'entrar', title: 'Entrar · Todo Negócio', loadComponent: () => import('./pages/entrar/entrar').then((m) => m.Entrar) },
  { path: '**', title: 'Página não encontrada · Todo Negócio', loadComponent: () => import('./pages/nao-encontrada/nao-encontrada').then((m) => m.NaoEncontrada) }
];
