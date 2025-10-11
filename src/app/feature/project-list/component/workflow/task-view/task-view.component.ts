import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { ButtonType } from '@enum/button.type';
import { DialogMode, DialogSize } from '@enum/dialog.enum';
import { ApiResponseModel } from '@model/base/api-response.model';
import { ToastService } from '@service/toast.service';
import { DatetimeHelper } from '../../../../../shared/helper/datetime.helper';
import { ProjectTableModel } from '../../../model/project-table.model';
import { TaskHoEmailModel } from '../../../model/task-ho-email.model';
import { ProjectLangPairModel, TaskDetailModel, TaskTableModel } from '../../../model/workflow.model';
import { TaskDataService } from '../../../service/task-data.service';
import { WorkflowDataService } from '../../../service/workflow-data.service';
import { WorkflowService } from '../../../service/workflow.service';

@Component({
  selector: 'app-task-view',
  templateUrl: './task-view.component.html',
  styleUrl: './task-view.component.scss',
  providers: [TaskDataService],
})
export class TaskViewComponent implements OnInit {
  @Input() visible = false;
  @Input() langPair?: ProjectLangPairModel;
  @Input() task!: TaskTableModel;
  @Input() selectedTab = 1;
  @Output() visibleChange = new EventEmitter<boolean>();
  @Output() reload = new EventEmitter<void>();
  @Output() hoEmail = new EventEmitter();
  dialogSize = DialogSize;
  dialogMode = DialogMode;
  buttonType = ButtonType;
  pDateFormat = DatetimeHelper.P_DATE_FORMAT;
  project!: ProjectTableModel;
  detail?: TaskDetailModel;
  status = '';
  constructor(
    private workflowService: WorkflowService,
    private taskDataService: TaskDataService,
    private toastService: ToastService,
    private workflowDataService: WorkflowDataService,
  ) {
    this.project = this.workflowDataService.project!;
  }
  ngOnInit(): void {
    this.workflowService.getDropdownForEdit(this.task.id).subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        this.taskDataService.setEditDropdown(res.data);
        return;
      }
      this.toastService.responseError(res);
    });
  }
  onClose() {
    this.visibleChange.emit(false);
    this.reload.emit();
  }

  onChangeTab($event: MouseEvent, number: number) {}

  onSetDetail($event: any) {
    this.detail = $event;
  }

  onHoEmail(hoEmail: TaskHoEmailModel) {
    this.hoEmail.emit(hoEmail);
    this.visibleChange.emit(false);
  }
}
