import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { FullCalendarModule } from '@fullcalendar/angular';
import { SharedModule } from '../../shared/shared.module';
import { ManageFeedbackComponent } from './component/manage-feedback/manage-feedback.component';
import { ManageFilterComponent } from './component/manage-filter/manage-filter.component';
import { SendEmailComponent } from './component/send-email/send-email.component';
import { SupplierActivateComponent } from './component/supplier-activate/supplier-activate.component';
import { ProductionInfoFormComponent } from './component/supplier-edit/production-info-form/production-info-form.component';
import { ProductionInfoComponent } from './component/supplier-edit/production-info/production-info.component';
import { SupplierEditComponent } from './component/supplier-edit/supplier-edit.component';
import { TestResultFormComponent } from './component/supplier-edit/test-result-form/test-result-form.component';
import { TestResultComponent } from './component/supplier-edit/test-result/test-result.component';
import { SupplierFormComponent } from './component/supplier-form/supplier-form.component';
import { SupplierManageComponent } from './component/supplier-manage/supplier-manage.component';
import { SupplierViewComponent } from './component/supplier-view/supplier-view.component';
import { ViewAbsenceNoticeComponent } from './component/view-absence-notice/view-absence-notice.component';
import { ViewGeneralInfoComponent } from './component/view-general-info/view-general-info.component';
import { PerAmPmNotesComponent } from './component/view-performance/per-am-pm-notes/per-am-pm-notes.component';
import { PerTestResultComponent } from './component/view-performance/per-test-result/per-test-result.component';
import { PerVmNoteComponent } from './component/view-performance/per-vm-note/per-vm-note.component';
import { PerformanceTableComponent } from './component/view-performance/performance-table/performance-table.component';
import { ViewPerformanceComponent } from './component/view-performance/view-performance.component';
import { ProSelfClaimComponent } from './component/view-production-info/pro-self-claim/pro-self-claim.component';
import { ProServiceRateComponent } from './component/view-production-info/pro-service-rate/pro-service-rate.component';
import { ViewProductionInfoComponent } from './component/view-production-info/view-production-info.component';
import { CreateDropdownResolver } from './resolver/create-dropdown.resolver';
import { EditDropdownResolver } from './resolver/edit-dropdown.resolver';
import { FeedbackDropdownResolver } from './resolver/feedback-dropdown.resolver';
import { FilterDropdownResolver } from './resolver/filter-dropdown.resolver';
import { ProductionDropdownResolver } from './service/production-dropdown.resolver';
import { TestResultDropdownResolve } from './service/test-result-dropdown.resolve';

@NgModule({
  imports: [
    RouterModule.forChild([
      {
        path: '',
        component: SupplierManageComponent,
        resolve: {
          filterDropdown: FilterDropdownResolver,
          createDropdown: CreateDropdownResolver,
          editDropdown: EditDropdownResolver,
          testResultDropdown: TestResultDropdownResolve,
          productionDropdown: ProductionDropdownResolver,
          feedbackDropdown: FeedbackDropdownResolver,
        },
      },
    ]),
    SharedModule,
    FullCalendarModule,
  ],
  declarations: [
    SupplierManageComponent,
    SupplierFormComponent,
    ManageFilterComponent,
    SupplierEditComponent,
    ProductionInfoComponent,
    ProductionInfoFormComponent,
    PerVmNoteComponent,
    PerAmPmNotesComponent,
    PerTestResultComponent,
    TestResultComponent,
    TestResultFormComponent,
    SupplierViewComponent,
    ViewPerformanceComponent,
    PerformanceTableComponent,
    ViewProductionInfoComponent,
    ProServiceRateComponent,
    ProSelfClaimComponent,
    ViewGeneralInfoComponent,
    ViewAbsenceNoticeComponent,
    SupplierActivateComponent,
    SendEmailComponent,
    ManageFeedbackComponent,
  ],
})
export class SupplierModule {}
