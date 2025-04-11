import { Component, OnInit } from '@angular/core';
import { WorkflowTemplateModel } from '@model/task/workflow-template.model';
import { ConfirmDialogService } from '@service/confirm-dialog.service';
import { ToastService } from '@service/toast.service';
import { WorkflowTemplateService } from '@service/workflow-template.service';
import { Observable } from 'rxjs';
import { ITableLayoutComponent } from '../../../../shared/component/itable-layout.component';
import { WorkflowTemplateTableColumns } from '../../config/workflow-template.config';

@Component({
  selector: 'app-workflow-template',
  templateUrl: './workflow-template.component.html',
  styleUrl: './workflow-template.component.scss',
})
export class WorkflowTemplateComponent extends ITableLayoutComponent<WorkflowTemplateModel> implements OnInit {
  deleteConfirmMessage = 'Are you sure to delete this item?';
  deleteSuccessMessage = 'Item is deleted!';

  columns = [...WorkflowTemplateTableColumns];
  showWorkflowForm: boolean = false;

  constructor(
    private workflowTemplateService: WorkflowTemplateService,
    toastService: ToastService,
    confirmService: ConfirmDialogService,
  ) {
    super(workflowTemplateService, toastService, confirmService);
  }

  onAdd() {
    this.selectedItem = undefined;
    this.showWorkflowForm = true;
  }

  onEdit() {
    this.showWorkflowForm = true;
  }

  getByPage$(param: any): Observable<any> {
    return this.workflowTemplateService.getPage(param.pageNumber, this.pageSize);
  }

  identify(): any {
    return this.selectedItem?.id;
  }

  toTableModel(item: any): WorkflowTemplateModel {
    return item as WorkflowTemplateModel;
  }

  ngOnInit(): void {}
}
