import { Component } from '@angular/core';
import { TaskTypeService } from '@service/task-type.service';
import { ToastService } from '@service/toast.service';
import { TaskTypeTableColumns } from '../../config/task-type-table.columns';
import { TaskTypeModel } from '@model/task/task-type.model';
import { ApiResponseModel } from '@model/base/api-response.model';
import { ConfirmDialogService } from '@service/confirm-dialog.service';

@Component({
  selector: 'app-task-type',
  templateUrl: './task-type.component.html',
  styleUrl: './task-type.component.scss'
})
export class TaskTypeComponent {
  columns = [...TaskTypeTableColumns];
  data: TaskTypeModel[] = [];
  selectedRow?: TaskTypeModel;
  showTaskTypeForm: boolean = false;

  constructor(
    private taskTypeService: TaskTypeService,
    private confirmService: ConfirmDialogService,
    private toastService: ToastService
  ) {
  }

  ngOnInit() {
    this.getTaskType();
  }

  getTaskType() {
    this.taskTypeService.list().subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        this.data = res.data;
      }
    });
  }

  onAdd() {
    this.selectedRow = undefined;
    this.showTaskTypeForm = true;
  }

  onEdit() {
    this.showTaskTypeForm = true;
  }

  onDelete() {
    this.confirmService.confirm(
      'Are you sure you want to delete this item?',
      () => {
        this.taskTypeService.delete(this.selectedRow?.id!).subscribe((res: ApiResponseModel) => {
          if (res.succeeded) {
            this.toastService.success('Delete successfully');
            this.getTaskType();
            return;
          }
          this.toastService.error(res.message);
        });
      },
      () => {
      }
    );
  }
}
