import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { FileUpload } from 'primeng/fileupload';
import { Toast } from 'primeng/toast';
import { SharedModule } from '../../shared/shared.module';
import { ContactListComponent } from './component/contact-list/contact-list.component';
import { LeadTrackingFormComponent } from './component/lead-tracking-form/lead-tracking-form.component';
import { LeadTrackingComponent } from './component/lead-tracking-manage/lead-tracking-manage.component';
import { ShortNameFormComponent } from './component/sort-name-form/short-name-form.component';

@NgModule({
  declarations: [LeadTrackingComponent, LeadTrackingFormComponent, ShortNameFormComponent, ContactListComponent],
  imports: [
    RouterModule.forChild([
      {
        path: '',
        component: LeadTrackingComponent,
      },
    ]),
    SharedModule,
    FileUpload,
    Toast,
  ],
  providers: [],
  bootstrap: [],
})
export class LeadTrackingModule {}
