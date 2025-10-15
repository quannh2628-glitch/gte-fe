import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { SharedModule } from '../../shared/shared.module';
import { HoEmailFormComponent } from './component/ho-email-form/ho-email-form.component';
import { LockPreviousMonthComponent } from './component/lock-previous-month/lock-previous-month.component';
import { MultipleDuplicateFormComponent } from './component/multiple-duplicate-form/multiple-duplicate-form.component';
import { NewProjectDialogComponent } from './component/new-project-dialog/new-project-dialog.component';
import { ProjectDetailComponent } from './component/project-detail/project-detail.component';
import { ProjectFormComponent } from './component/project-form/project-form.component';
import { ProjectKpiComponent } from './component/project-kpi/project-kpi.component';
import { ProjectListManageComponent } from './component/project-list-manage/project-list-manage.component';
import { DuplicateLangPairComponent } from './component/workflow/duplicate-lang-pair/duplicate-lang-pair.component';
import { FuzyModeComponent } from './component/workflow/fuzy-mode/fuzy-mode.component';
import { NewTaskFormComponent } from './component/workflow/new-task-form/new-task-form.component';
import { NewWorkflowFormComponent } from './component/workflow/new-workflow-form/new-workflow-form.component';
import { TaskDeliveryComponent } from './component/workflow/task-delivery/task-delivery.component';
import { TaskDetailComponent } from './component/workflow/task-detail/task-detail.component';
import { TaskHoEmailComponent } from './component/workflow/task-ho-email/task-ho-email.component';
import { TaskLogsComponent } from './component/workflow/task-logs/task-logs.component';
import { TaskViewComponent } from './component/workflow/task-view/task-view.component';
import { ViewWorkflowFormComponent } from './component/workflow/view-workflow-form/view-workflow-form.component';
import { WorkflowItemComponent } from './component/workflow/workflow-item/workflow-item.component';
import { WorkflowComponent } from './component/workflow/workflow.component';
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
  declarations: [
    ProjectListManageComponent,
    ProjectFormComponent,
    MultipleDuplicateFormComponent,
    HoEmailFormComponent,
    LockPreviousMonthComponent,
    NewProjectDialogComponent,
    ProjectDetailComponent,
    WorkflowComponent,
    WorkflowItemComponent,
    NewTaskFormComponent,
    NewWorkflowFormComponent,
    ViewWorkflowFormComponent,
    ProjectKpiComponent,
    TaskViewComponent,
    TaskDetailComponent,
    TaskDeliveryComponent,
    TaskLogsComponent,
    FuzyModeComponent,
    TaskHoEmailComponent,
    DuplicateLangPairComponent,
  ],
})
export class ProjectListModule {}
