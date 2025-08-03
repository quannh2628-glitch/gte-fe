import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { SharedModule } from '../../shared/shared.module';
import { ProjectFormComponent } from './component/project-form/project-form.component';
import { ProjectListManageComponent } from './component/project-list-manage/project-list-manage.component';

@NgModule({
  imports: [
    RouterModule.forChild([
      {
        path: '',
        component: ProjectListManageComponent,
      },
    ]),
    SharedModule,
  ],
  declarations: [ProjectListManageComponent, ProjectFormComponent],
})
export class ProjectListModule {}
