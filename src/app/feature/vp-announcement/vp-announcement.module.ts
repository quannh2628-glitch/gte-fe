import { CommonModule, NgIf } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { Button } from 'primeng/button';
import { DropdownModule } from 'primeng/dropdown';
import { InputText } from 'primeng/inputtext';
import { Textarea } from 'primeng/textarea';
import { SharedModule } from '../../shared/shared.module';
import { VpAnnouncementManageComponent } from './component/vp-announcement-manage/vp-announcement-manage.component';
import { VendorNotifyFormComponent } from './component/vendor-notify-form/vendor-notify-form.component';
import { Calendar } from 'primeng/calendar';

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
