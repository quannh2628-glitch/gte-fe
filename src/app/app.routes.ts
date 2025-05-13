import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { NavigationRouter } from '@enum/navigation.enum';
import { MainLayoutComponent } from './core/layout/main-layout/main-layout.component';

export const routes: Routes = [
  {
    path: '',
    component: MainLayoutComponent,
    children: [
      {
        path: NavigationRouter.CompanyData,
        loadChildren: () => import('./feature/company-data/company-data.module').then((m) => m.CompanyDataModule),
      },
      {
        path: NavigationRouter.Category,
        loadChildren: () => import('./feature/category/category.module').then((m) => m.CategoryModule),
      },
      {
        path: NavigationRouter.Currency,
        loadChildren: () => import('./feature/currency/currency.module').then((m) => m.CurrencyModule),
      },
      {
        path: NavigationRouter.Task,
        loadChildren: () => import('./feature/task/task.module').then((m) => m.TaskModule),
      },
      {
        path: NavigationRouter.VPAnnouncement,
        loadChildren: () => import('./feature/vp-announcement/vp-announcement.module').then((m) => m.VpAnnouncementModule),
      },
      {
        path: 'client/:leadId',
        loadChildren: () => import('./feature/client/client.module').then((m) => m.ClientModule),
      },
      {
        path: NavigationRouter.Client,
        loadChildren: () => import('./feature/client/client.module').then((m) => m.ClientModule),
      },
      {
        path: NavigationRouter.LeadTracking,
        loadChildren: () => import('./feature/lead-tracking/lead-tracking.module').then((m) => m.LeadTrackingModule),
      },
      {
        path: NavigationRouter.Pipeline,
        loadChildren: () => import('./feature/pipeline/pipeline.module').then((m) => m.PipelineModule),
      },
      {
        path: NavigationRouter.Supplier,
        loadChildren: () => import('./feature/supplier/supplier.module').then((m) => m.SupplierModule),
      },
      {
        path: NavigationRouter.ResourceRequest,
        loadChildren: () => import('./feature/resource-request/resource-request.module').then((m) => m.ResourceRequestModule),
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
