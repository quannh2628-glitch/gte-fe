import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { SharedModule } from '../../shared/shared.module';
import { ManageFilterComponent } from './component/manage-filter/manage-filter.component';
import { ProductionInfoFormComponent } from './component/production-info-form/production-info-form.component';
import { ProductionInfoComponent } from './component/production-info/production-info.component';
import { SupplierEditComponent } from './component/supplier-edit/supplier-edit.component';
import { SupplierFormComponent } from './component/supplier-form/supplier-form.component';
import { SupplierManageComponent } from './component/supplier-manage/supplier-manage.component';
import { SupplierViewComponent } from './component/supplier-view/supplier-view.component';
import { TestResultFormComponent } from './component/test-result-form/test-result-form.component';
import { TestResultComponent } from './component/test-result/test-result.component';
import { ViewAbsenceNoticeComponent } from './component/view-absence-notice/view-absence-notice.component';
import { ViewGeneralInfoComponent } from './component/view-general-info/view-general-info.component';
import { ViewPerformanceComponent } from './component/view-performance/view-performance.component';
import { ViewProductionInfoComponent } from './component/view-production-info/view-production-info.component';
import { CreateDropdownResolver } from './service/create-dropdown.resolver';
import { EditDropdownResolver } from './service/edit-dropdown.resolver';
import { FilterDropdownResolver } from './service/filter-dropdown.resolver';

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
        },
      },
    ]),
    SharedModule,
  ],
  declarations: [
    SupplierManageComponent,
    SupplierFormComponent,
    ManageFilterComponent,
    SupplierEditComponent,
    ProductionInfoComponent,
    ProductionInfoFormComponent,
    TestResultComponent,
    TestResultFormComponent,
    SupplierViewComponent,
    ViewPerformanceComponent,
    ViewProductionInfoComponent,
    ViewGeneralInfoComponent,
    ViewAbsenceNoticeComponent,
  ],
})
export class SupplierModule {}
