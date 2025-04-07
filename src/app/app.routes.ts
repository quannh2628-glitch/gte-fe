import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MainLayoutComponent } from './core/layout/main-layout/main-layout.component';
import { VpAnnouncementModule } from './feature/vp-announcement/vp-announcement.module';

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
        path: 'task',
        loadChildren: () => import('./feature/task/task.module').then((m) => m.TaskModule),
      },
      {
        path: 'vp-announcement',
        loadChildren: () => import('./feature/vp-announcement/vp-announcement.module').then((m) => m.VpAnnouncementModule),
      },
      {
        path: 'client/:leadId',
        loadChildren: () => import('./feature/client/client.module').then((m) => m.ClientModule),
      },
      {
        path: 'client',
        loadChildren: () => import('./feature/client/client.module').then((m) => m.ClientModule),
      },
      {
        path: 'lead-tracking',
        loadChildren: () => import('./feature/lead-tracking/lead-tracking.module').then((m) => m.LeadTrackingModule),
      },
      {
        path: 'pipeline',
        loadChildren: () => import('./feature/pipeline/pipeline.module').then((m) => m.PipelineModule),
      },
      { path: '', redirectTo: 'client', pathMatch: 'full' },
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
