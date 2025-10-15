import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { ButtonType } from '@enum/button.type';
import { TableMode } from '@enum/table.enum';
import { ApiResponseModel } from '@model/base/api-response.model';
import { TableColumModel } from '@model/base/table-colum.model';
import { ToastService } from '@service/toast.service';
import { TaskLogTableColumns } from '../../../config/workflow.config';
import { ProjectTableModel } from '../../../model/project-table.model';
import { TaskLogModel } from '../../../model/task-log.model';
import { ProjectLangPairModel, TaskTableModel } from '../../../model/workflow.model';
import { WorkflowService } from '../../../service/workflow.service';

@Component({
  selector: 'app-task-logs',
  templateUrl: './task-logs.component.html',
  styleUrl: './task-logs.component.scss',
})
export class TaskLogsComponent implements OnInit {
  @Input() project?: ProjectTableModel;
  @Input() langPair?: ProjectLangPairModel;
  @Input() task!: TaskTableModel;
  @Output() visibleChange = new EventEmitter();
  data: TaskLogModel[] = [];
  columns: TableColumModel[] = TaskLogTableColumns;
  tableMode = TableMode;
  constructor(
    private workflowService: WorkflowService,
    private toastService: ToastService,
  ) {}
  ngOnInit(): void {
    this.workflowService.taskLogs(this.task.id).subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        this.data = (res.data || []).map((i: any) => ({ ...i, id: i.index })) as TaskLogModel[];
        return;
      }
      this.toastService.responseError(res);
    });
  }

  protected readonly buttonType = ButtonType;

  onClose() {
    this.visibleChange.emit(false);
  }
}
