import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { SharedModule } from '../../shared/shared.module';
import { CrmManagerComponent } from './component/crm-manager/crm-manager.component';
import { LeadTrackingComponent } from './component/lead-tracking/lead-tracking.component';
import { Menu } from 'primeng/menu';

@NgModule({
  declarations: [
    CrmManagerComponent,
    LeadTrackingComponent
  ],
  imports: [
    SharedModule,
    RouterModule.forChild([
      {
        path: '',
        component: CrmManagerComponent
      }
    ]),
    Menu
  ]
})
export class CrmManagerModule { }
