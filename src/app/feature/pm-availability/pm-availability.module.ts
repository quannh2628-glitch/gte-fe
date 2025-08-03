import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { SharedModule } from '../../shared/shared.module';
import { PmAvailabilityManageComponent } from './component/pm-availability-manage/pm-availability-manage.component';

@NgModule({
  declarations: [PmAvailabilityManageComponent],
  imports: [
    RouterModule.forChild([
      {
        path: '',
        component: PmAvailabilityManageComponent,
      },
    ]),
    SharedModule,
  ],
  exports: [],
})
export class PmAvailabilityModule {}
