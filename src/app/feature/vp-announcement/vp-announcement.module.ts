import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Calendar } from 'primeng/calendar';
import { SharedModule } from '../../shared/shared.module';
import { VendorNotifyFormComponent } from './component/vendor-notify-form/vendor-notify-form.component';
import { VpAnnouncementManageComponent } from './component/vp-announcement-manage/vp-announcement-manage.component';

@NgModule({
  declarations: [VpAnnouncementManageComponent, VendorNotifyFormComponent],
  imports: [
    RouterModule.forChild([
      {
        path: '',
        component: VpAnnouncementManageComponent,
      },
    ]),
    SharedModule,
    Calendar,
  ],
  providers: [],
  bootstrap: [],
  exports: [],
})
export class VpAnnouncementModule {}
