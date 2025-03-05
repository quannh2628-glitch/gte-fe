import { Component, OnInit } from '@angular/core';
import { ApiResponseModel } from '@model/base/api-response.model';
import { WorkflowTemplateModel } from '@model/task/workflow-template.model';
import { ConfirmDialogService } from '@service/confirm-dialog.service';
import { ToastService } from '@service/toast.service';
import { WorkflowTemplateService } from '@service/workflow-template.service';
import { WorkflowTemplateTableColumns } from '../../config/workflow-template.config';

@Component({
  selector: 'app-workflow-template',
  templateUrl: './workflow-template.component.html',
  styleUrl: './workflow-template.component.scss',
})
export class WorkflowTemplateComponent implements OnInit {
  columns = [...WorkflowTemplateTableColumns];
  data: WorkflowTemplateModel[] = [];
  selectedRow?: WorkflowTemplateModel;
  showWorkflowForm: boolean = false;

  constructor(
    private workflowTemplateService: WorkflowTemplateService,
    private confirmService: ConfirmDialogService,
    private toastService: ToastService,
  ) {}

  ngOnInit(): void {
    this.getData();
  }

  onAdd() {
    this.selectedRow = undefined;
    this.showWorkflowForm = true;
  }

  onEdit() {
    this.showWorkflowForm = true;
  }

  onDelete() {
    this.confirmService.confirm(
      'Are you sure you want to delete this item?',
      () => {
        this.workflowTemplateService.delete(this.selectedRow?.id!).subscribe((res: ApiResponseModel) => {
          if (res.succeeded) {
            this.toastService.success('Delete successfully');
            this.getData();
            return;
          }
          this.toastService.error(res.message);
        });
      },
      () => {},
    );
  }

  getData() {
    this.workflowTemplateService.list().subscribe((res: any) => {
      if (res.succeeded) {
        this.data = res.data;
      }
    });
  }
}
