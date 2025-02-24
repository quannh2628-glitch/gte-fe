import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule, Routes } from '@angular/router';
import { SharedModule } from '../../shared/shared.module';
import { DepartmentFormComponent } from './component/department-form/department-form.component';
import { DepartmentManageComponent } from './component/department-manage/department-manage.component';

const routes: Routes = [
  {
    path: '',
    component: DepartmentManageComponent,
  },
];

@NgModule({
  declarations: [DepartmentManageComponent, DepartmentFormComponent],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    RouterModule.forChild(routes),
    SharedModule,
  ],
  exports: [DepartmentManageComponent, DepartmentFormComponent, RouterModule], // Xuất các component nếu cần dùng ở module khác
})
export class DepartmentModule {}
