import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'products', pathMatch: 'full' },
  {
    path: 'products',
    loadComponent: () =>
      import('./components/product-table/product-table.component')
        .then(m => m.ProductTableComponent)
  },
  {
    path: 'products/create',
    loadComponent: () =>
      import('./components/product-form/product-form.component')
        .then(m => m.ProductFormComponent)
  },
  {
    path: 'products/:id',
    loadComponent: () =>
      import('./components/product-form/product-form.component')
        .then(m => m.ProductFormComponent)
  },
  {
    path: 'table',
    loadComponent: () =>
      import('./components/data-table-pro/data-table-pro.component')
        .then(m => m.DataTableProComponent)
  },
  {
    path: 'form',
    loadComponent: () =>
      import('./components/zod-form/zod-form.component')
        .then(m => m.ZodFormComponent)
  },
  {
    path: 'orders',
    loadComponent: () =>
      import('./components/product-orders/product-orders.component')
        .then(m => m.ProductOrdersComponent)
  },
];
