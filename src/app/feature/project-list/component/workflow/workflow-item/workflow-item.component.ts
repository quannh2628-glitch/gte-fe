import { AfterContentInit, Component, Input, TemplateRef, ViewChild } from '@angular/core';
import { ButtonType } from '@enum/button.type';
import { SizeEnum } from '@enum/size.enum';
import { TableMode } from '@enum/table.enum';
import { ApiResponseModel } from '@model/base/api-response.model';
import { TableColumModel } from '@model/base/table-colum.model';
import { ConfirmDialogService } from '@service/confirm-dialog.service';
import { ToastService } from '@service/toast.service';
import { WorkflowTableColumns } from '../../../config/workflow.config';
import { TaskStatusEnum } from '../../../enum/workflow.enum';
import { ProjectTableModel } from '../../../model/project-table.model';
import { TaskHoEmailModel } from '../../../model/task-ho-email.model';
import { ProjectLangPairModel, TaskTableModel } from '../../../model/workflow.model';
import { WorkflowDataService } from '../../../service/workflow-data.service';
import { WorkflowService } from '../../../service/workflow.service';

@Component({
  selector: 'app-workflow-item',
  templateUrl: './workflow-item.component.html',
  styleUrl: './workflow-item.component.scss',
})
export class WorkflowItemComponent implements AfterContentInit {
  @Input() langPair!: ProjectLangPairModel;
  project!: ProjectTableModel;
  showTable = true;
  buttonType = ButtonType;
  tableMode = TableMode;
  columns = WorkflowTableColumns;
  data: TaskTableModel[] = [];
  selectedItem?: TaskTableModel;
  pageSize = 10;
  first = 0;
  totalRecords = 0;
  showNewTask = false;
  showNewWorkflow = false;
  showDuplicate = false;
  showView = false;
  sizeEnum = SizeEnum;
  showHOEmail = false;
  hoEmail?: TaskHoEmailModel;
  showDuplicateLangPairs = false;
  @ViewChild('status', { static: true }) statusTmp!: TemplateRef<any>;
  @ViewChild('autoForward', { static: true }) autoForwardTmp!: TemplateRef<any>;
  @ViewChild('taskId', { static: true }) taskIdTmp!: TemplateRef<any>;
  constructor(
    private workflowService: WorkflowService,
    private toastService: ToastService,
    private confirmService: ConfirmDialogService,
    private workflowDataService: WorkflowDataService,
  ) {
    this.project = this.workflowDataService.project!;
  }

  ngAfterContentInit(): void {
    this.columns.forEach((column: TableColumModel) => {
      if (column.field == 'statusName') {
        column.template = this.statusTmp;
      }
      if (column.field == 'autoNextStep') {
        column.template = this.autoForwardTmp;
      }
      if (column.field == 'code') {
        column.template = this.taskIdTmp;
      }
    });
  }
  onAddWorkflow() {
    this.showNewWorkflow = true;
  }

  onAddTask() {
    this.showNewTask = true;
  }

  onDuplicateLP() {
    this.showDuplicateLangPairs = true;
  }

  getByPage(event: any = null) {
    let pageIndex = this.first / this.pageSize + 1;
    if (event) {
      this.first = event.first;
      this.pageSize = event.rows;
      pageIndex = event.first / event.rows + 1;
    }

    const params: any = {
      pageNumber: pageIndex,
      pageSize: this.pageSize,
      sourceLanguage: this.langPair.sourceLanguage,
      targetLanguage: this.langPair.targetLanguage,
      projectId: this.project.id,
    };

    this.workflowService.getPage(params).subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        this.data = res.data as TaskTableModel[];
        this.totalRecords = res.total!;
        return;
      }
      this.toastService.responseError(res);
    });
  }

  onView(row: any) {
    this.selectedItem = row;
    this.showView = true;
  }

  onDuplicate(row: any) {
    this.selectedItem = row;
    this.confirmService.confirmProcess()?.subscribe((confirm: boolean) => {
      if (confirm) {
        this.workflowService.duplicateTask(row.id).subscribe((res: ApiResponseModel) => {
          if (res.succeeded) {
            this.toastService.success(`Task is duplicated!`);
            this.getByPage();
            return;
          }
          this.toastService.responseError(res);
        });
      }
    });
  }

  onApproval(row: any) {}

  onHoEmail(hoEmail: TaskHoEmailModel) {
    this.hoEmail = hoEmail;
    this.showHOEmail = true;
  }

  onDelete(row: any) {
    this.selectedItem = row;
    this.confirmService.confirmProcess()?.subscribe((confirm: boolean) => {
      if (confirm) {
        this.workflowService.deleteTask(row.id).subscribe((res: ApiResponseModel) => {
          if (res.succeeded) {
            this.toastService.success(`Task is deleted!`);
            this.getByPage();
            return;
          }
          this.toastService.responseError(res);
        });
      }
    });
  }

  onAutoForwardChange(row: any) {
    this.workflowService.updateAutoForward(row!.id).subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        this.toastService.success(`Autoforward is ${row.autoForward ? 'enabled' : 'disabled'}!`);
        return;
      }
      this.toastService.responseError(res);
    });
  }

  canAutoForward(row: TaskTableModel) {
    row.statusName === TaskStatusEnum.CONFIRMATION_PENDING || row.statusName === TaskStatusEnum.WORKING;
  }
}
