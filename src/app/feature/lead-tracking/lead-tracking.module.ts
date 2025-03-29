import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { LeadTrackingComponent } from './component/lead-tracking-manage/lead-tracking-manage.component';
import { SharedModule } from '../../shared/shared.module';
import { LeadTrackingFormComponent } from './component/lead-tracking-form/lead-tracking-form.component';
@NgModule({
  declarations: [LeadTrackingComponent],
  imports: [
    RouterModule.forChild([
      {
        path: '',
        component: LeadTrackingComponent,
      },
    ]),
    SharedModule,
    LeadTrackingFormComponent,
  ],
  providers: [],
  bootstrap: [],
})
export class LeadTrackingModule {}
