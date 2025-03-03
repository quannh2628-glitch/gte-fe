import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { SharedModule } from '../../shared/shared.module';
import { TaskManageComponent } from './component/task-manage/task-manage.component';
import { TaskTypeComponent } from './component/task-type/task-type.component';
import { TaskTypeFormComponent } from './component/task-type-form/task-type-form.component';
import { WorkflowTemplateFormComponent } from './component/workflow-template-form/workflow-template-form.component';
import { WorkflowTemplateComponent } from './component/workflow-template/workflow-template.component';
import { TagInputModule } from 'ngx-chips';

@NgModule({
  declarations: [TaskManageComponent, TaskTypeComponent, WorkflowTemplateComponent, WorkflowTemplateFormComponent, TaskTypeFormComponent],
  imports: [RouterModule.forChild([{ path: '', component: TaskManageComponent }]), SharedModule, TagInputModule],
  exports: []
})
export class TaskModule {
}
