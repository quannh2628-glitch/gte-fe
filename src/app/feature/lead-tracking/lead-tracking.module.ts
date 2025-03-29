import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { LeadTrackingComponent } from './component/lead-tracking-manage/lead-tracking-manage.component';
import { SharedModule } from '../../shared/shared.module';
@NgModule({
  declarations: [
    LeadTrackingComponent
  ],
  imports: [
    RouterModule.forChild([
      {
        path: '',
        component: LeadTrackingComponent,
      },
    ]),
    SharedModule,
  ],
  providers: [],
  bootstrap: [],
})
export class LeadTrackingModule {}
