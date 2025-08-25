import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ToggleSwitch } from 'primeng/toggleswitch';
import { SharedModule } from '../../shared/shared.module';
import { HoEmailFormComponent } from './component/ho-email-form/ho-email-form.component';
import { MultipleDuplicateFormComponent } from './component/multiple-duplicate-form/multiple-duplicate-form.component';
import { ProjectFormComponent } from './component/project-form/project-form.component';
import { ProjectListManageComponent } from './component/project-list-manage/project-list-manage.component';
import { CreateDropdownResolver } from './resolver/create-dropdown.resolver';
import { TableFilterDropdownResolver } from './resolver/table-filter-dropdown.resolver';

@NgModule({
  imports: [
    RouterModule.forChild([
      {
        path: '',
        component: ProjectListManageComponent,
        resolve: {
          createDropdown: CreateDropdownResolver,
          tableFilterDropdown: TableFilterDropdownResolver,
        },
      },
    ]),
    SharedModule,
  ],
  declarations: [ProjectListManageComponent, ProjectFormComponent, MultipleDuplicateFormComponent, HoEmailFormComponent],
})
export class ProjectListModule {}
