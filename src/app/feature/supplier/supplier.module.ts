import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { SharedModule } from '../../shared/shared.module';
import { ManageFilterComponent } from './component/manage-filter/manage-filter.component';
import { SupplierFormComponent } from './component/supplier-form/supplier-form.component';
import { SupplierManageComponent } from './component/supplier-manage/supplier-manage.component';

@NgModule({
  imports: [RouterModule.forChild([{ path: '', component: SupplierManageComponent }]), SharedModule],
  declarations: [SupplierManageComponent, SupplierFormComponent, ManageFilterComponent],
})
export class SupplierModule {}
