import { Routes } from '@angular/router';

export const PRODUTOS_ROUTES: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'listar' },
  {
    path: 'listar',
    loadComponent: () =>
      import('./produto-listar/produto-listar').then(m => m.ProdutoListar)
  },
  {
    path: 'novo',
    loadComponent: () =>
      import('./produto-cadastrar/produto-cadastrar').then(m => m.ProdutoCadastrar)
  },
  {
    path: ':id/editar',
    loadComponent: () =>
      import('./produto-cadastrar/produto-cadastrar').then(m => m.ProdutoCadastrar)
  }
];
