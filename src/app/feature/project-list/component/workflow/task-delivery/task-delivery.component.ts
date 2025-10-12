import { Component, Input } from '@angular/core';
import { ApiResponseModel } from '@model/base/api-response.model';
import { ConfirmDialogService } from '@service/confirm-dialog.service';
import { ToastService } from '@service/toast.service';
import { ProjectTableModel } from '../../../model/project-table.model';
import { ProjectLangPairModel, TaskTableModel } from '../../../model/workflow.model';
import { WorkflowDataService } from '../../../service/workflow-data.service';
import { WorkflowService } from '../../../service/workflow.service';

@Component({
  selector: 'app-task-delivery',
  templateUrl: './task-delivery.component.html',
  styleUrl: './task-delivery.component.scss',
})
export class TaskDeliveryComponent {
  @Input() langPair?: ProjectLangPairModel;
  @Input() task!: TaskTableModel;
  project!: ProjectTableModel;
  constructor(
    private workflowDataService: WorkflowDataService,
    private workflowService: WorkflowService,
    private toastService: ToastService,
    private confirmService: ConfirmDialogService,
  ) {
    this.project = this.workflowDataService.project!;
  }
  ngOnInit(): void {
    this.workflowService.deadlinesByTask(this.task.id).subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        console.log(res.data);
        return;
      }
      this.toastService.responseError(res);
    });
  }
}
