import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { SharedModule } from '../../shared/shared.module';
import { CompanyDataComponent } from './component/company-data/company-data.component';
import { EntityBankInfoFormComponent } from './component/entity-bank-info-form/entity-bank-info-form.component';
import { PermissionInfoFormComponent } from './component/permission-info-form/permission-info-form.component';
import { EntityFormComponent } from './component/entity-form/entity-form.component';
import { EntityComponent } from './component/entity/entity.component';
import { GroupPermissionComponent } from './component/group-permission/group-permission.component';
import { LeadConversionComponent } from './component/lead-conversion/lead-conversion.component';
import { RevenueTargetComponent } from './component/revenue-target/revenue-target.component';
import { StaffManagementComponent } from './component/staff-management/staff-management.component';
import { RoleComponent } from './component/role/role.component';
import { DepartmentComponent } from './component/department/department.component';

@NgModule({
  declarations: [
    CompanyDataComponent,
    StaffManagementComponent,
    GroupPermissionComponent,
    EntityComponent,
    EntityFormComponent,
    EntityBankInfoFormComponent,
    RevenueTargetComponent,
    LeadConversionComponent,
    RoleComponent,
    DepartmentComponent,
    PermissionInfoFormComponent,
  ],
  imports: [SharedModule, RouterModule.forChild([{ path: '', component: CompanyDataComponent }])],
})
export class CompanyDataModule {}
