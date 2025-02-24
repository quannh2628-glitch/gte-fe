import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MainLayoutComponent } from './core/layout/main-layout/main-layout.component';

export const routes: Routes = [
  {
    path: '',
    component: MainLayoutComponent,
    children: [
      {
        path: 'company-data',
        loadChildren: () => import('./feature/company-data/company-data.module').then((m) => m.CompanyDataModule),
      },
      {
        path: 'category',
        loadChildren: () => import('./feature/category/category.module').then((m) => m.CategoryModule),
      },
      {
        path: 'currency',
        loadChildren: () => import('./feature/currency/currency.module').then((m) => m.CurrencyModule),
      },
      {
        path: 'department',
        loadChildren: () => import('./feature/department/department.module').then((m) => m.DepartmentModule),
      },
      { path: '', redirectTo: 'currency', pathMatch: 'full' },
    ],
  },
  {
    path: 'auth',
    loadChildren: () => import('./core/core.module').then((m) => m.CoreModule),
  },
  { path: '**', redirectTo: '' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutes {}
