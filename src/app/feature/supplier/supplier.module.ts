import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { SharedModule } from '../../shared/shared.module';
import { ManageFilterComponent } from './component/manage-filter/manage-filter.component';
import { ProductionInfoFormComponent } from './component/production-info-form/production-info-form.component';
import { ProductionInfoComponent } from './component/production-info/production-info.component';
import { SupplierEditComponent } from './component/supplier-edit/supplier-edit.component';
import { SupplierFormComponent } from './component/supplier-form/supplier-form.component';
import { SupplierManageComponent } from './component/supplier-manage/supplier-manage.component';
import { TestResultFormComponent } from './component/test-result-form/test-result-form.component';
import { TestResultComponent } from './component/test-result/test-result.component';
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
  ],
})
export class SupplierModule {}
