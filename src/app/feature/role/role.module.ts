import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule, Routes } from '@angular/router';
import { SharedModule } from '../../shared/shared.module';
import { DepartmentFormComponent } from './component/department-form/department-form.component';
import { RoleManageComponent } from './component/department-manage/role-manage.component';

const routes: Routes = [
  {
    path: '',
    component: RoleManageComponent,
  },
];

@NgModule({
  declarations: [RoleManageComponent, DepartmentFormComponent],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    RouterModule.forChild(routes),
    SharedModule,
  ],
  exports: [RoleManageComponent, DepartmentFormComponent, RouterModule], // Xuất các component nếu cần dùng ở module khác
})
export class RoleModule {}
