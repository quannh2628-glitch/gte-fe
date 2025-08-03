import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { NavigationRouter } from '@enum/navigation.enum';
import { PermissionEnum } from '@enum/permission.enum';
import { MainLayoutComponent } from './core/layout/main-layout/main-layout.component';
import { AuthGuard } from './shared/guard/auth.guard';

export const routes: Routes = [
  {
    path: '',
    component: MainLayoutComponent,
    children: [
      {
        path: NavigationRouter.CompanyData,
        loadChildren: () => import('./feature/company-data/company-data.module').then((m) => m.CompanyDataModule),
        canActivate: [AuthGuard],
        data: {
          permissions: [
            PermissionEnum.SYS_STAFF_VIEW,
            PermissionEnum.SYS_ENT_VIEW,
            PermissionEnum.SYS_CTGY_VIEW,
            PermissionEnum.SYS_CURR_VIEW,
            PermissionEnum.SYS_VPA_VIEW,
          ],
        },
      },
      {
        path: NavigationRouter.Category,
        loadChildren: () => import('./feature/category/category.module').then((m) => m.CategoryModule),
        canActivate: [AuthGuard],
        data: {
          permissions: [PermissionEnum.SYS_CTGY_VIEW],
        },
      },
      {
        path: NavigationRouter.Currency,
        loadChildren: () => import('./feature/currency/currency.module').then((m) => m.CurrencyModule),
        canActivate: [AuthGuard],
        data: {
          permissions: [PermissionEnum.SYS_CURR_VIEW],
        },
      },
      {
        path: NavigationRouter.Task,
        loadChildren: () => import('./feature/task/task.module').then((m) => m.TaskModule),
        canActivate: [AuthGuard],
        data: {
          permissions: [PermissionEnum.SYS_TASK_VIEW],
        },
      },
      {
        path: NavigationRouter.VPAnnouncement,
        loadChildren: () => import('./feature/vp-announcement/vp-announcement.module').then((m) => m.VpAnnouncementModule),
        canActivate: [AuthGuard],
        data: {
          permissions: [PermissionEnum.SYS_VPA_VIEW],
        },
      },
      {
        path: 'client/:leadId',
        loadChildren: () => import('./feature/client/client.module').then((m) => m.ClientModule),
        canActivate: [AuthGuard],
        data: {
          permissions: [PermissionEnum.CRM_CLI_VIEW],
        },
      },
      {
        path: NavigationRouter.Client,
        loadChildren: () => import('./feature/client/client.module').then((m) => m.ClientModule),
        canActivate: [AuthGuard],
        data: {
          permissions: [PermissionEnum.CRM_CLI_VIEW],
        },
      },
      {
        path: NavigationRouter.LeadTracking,
        loadChildren: () => import('./feature/lead-tracking/lead-tracking.module').then((m) => m.LeadTrackingModule),
        canActivate: [AuthGuard],
        data: {
          permissions: [PermissionEnum.CRM_LEAD_VIEW],
        },
      },
      {
        path: NavigationRouter.Pipeline,
        loadChildren: () => import('./feature/pipeline/pipeline.module').then((m) => m.PipelineModule),
        canActivate: [AuthGuard],
        data: {
          permissions: [PermissionEnum.CRM_PIPE_VIEW],
        },
      },
      {
        path: NavigationRouter.Supplier,
        loadChildren: () => import('./feature/supplier/supplier.module').then((m) => m.SupplierModule),
        canActivate: [AuthGuard],
        data: {
          permissions: [PermissionEnum.VENDOR_SUP_VIEW],
        },
      },
      {
        path: NavigationRouter.ResourceRequest,
        loadChildren: () => import('./feature/resource-request/resource-request.module').then((m) => m.ResourceRequestModule),
        canActivate: [AuthGuard],
        data: {
          permissions: [PermissionEnum.VENDOR_REQ_VIEW],
        },
      },
      {
        path: NavigationRouter.PMAvailability,
        loadChildren: () => import('./feature/pm-availability/pm-availability.module').then((m) => m.PmAvailabilityModule),
        canActivate: [AuthGuard],
        data: {
          permissions: [PermissionEnum.PRJ_LIST_VIEW],
        },
      },
      {
        path: NavigationRouter.Project,
        loadChildren: () => import('./feature/project-list/project-list.module').then((m) => m.ProjectListModule),
        canActivate: [AuthGuard],
        data: {
          permissions: [PermissionEnum.PRJ_LIST_VIEW],
        },
      },
      {
        path: 'not-found',
        loadChildren: () => import('./feature/not-found/not-found.module').then((m) => m.NotFoundModule),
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
