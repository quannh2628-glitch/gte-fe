import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { SharedModule } from '../../shared/shared.module';
import { CompanyDataComponent } from './component/company-data/company-data.component';
import { DepartmentComponent } from './component/department/department.component';
import { EntityBankInfoFormComponent } from './component/entity-bank-info-form/entity-bank-info-form.component';
import { EntityFormComponent } from './component/entity-form/entity-form.component';
import { EntityComponent } from './component/entity/entity.component';
import { LeadConversionComponent } from './component/lead-conversion/lead-conversion.component';
import { PermissionInfoFormComponent } from './component/permission-info-form/permission-info-form.component';
import { RevenueTargetComponent } from './component/revenue-target/revenue-target.component';
import { RoleComponent } from './component/role/role.component';
import { StaffManagementComponent } from './component/staff-management/staff-management.component';

@NgModule({
  declarations: [
    CompanyDataComponent,
    StaffManagementComponent,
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
