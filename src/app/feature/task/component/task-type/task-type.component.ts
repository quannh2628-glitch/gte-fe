import { Component, OnInit } from '@angular/core';
import { ApiResponseModel } from '@model/base/api-response.model';
import { OptionModel } from '@model/base/option.model';
import { PTableLoadModel } from '@model/base/p-table-load.model';
import { TaskTypeModel } from '@model/task/task-type.model';
import { ConfirmDialogService } from '@service/confirm-dialog.service';
import { TaskTypeService } from '@service/task-type.service';
import { ToastService } from '@service/toast.service';
import { Observable } from 'rxjs';
import { ITableLayoutComponent } from '../../../../shared/component/itable-layout.component';
import { TaskTypeTableColumns } from '../../config/task-type-table.columns';

@Component({
  selector: 'app-task-type',
  templateUrl: './task-type.component.html',
  styleUrl: './task-type.component.scss',
})
export class TaskTypeComponent extends ITableLayoutComponent<TaskTypeModel> implements OnInit {
  columns = [...TaskTypeTableColumns];
  deleteConfirmMessage = 'Are you sure to delete this item?';
  deleteSuccessMessage = 'Item is deleted!';
  showTaskTypeForm: boolean = false;
  showConversionTable = false;
  priceUnitList: OptionModel[] = [];

  constructor(
    private taskTypeService: TaskTypeService,
    toastService: ToastService,
    confirmService: ConfirmDialogService,
  ) {
    super(taskTypeService, toastService, confirmService);
  }

  ngOnInit(): void {
    this.getPriceUnit();
  }

  private getPriceUnit() {
    this.taskTypeService.getPriceUnitList();
    this.taskTypeService.priceUnitList$.subscribe((res) => {
      if (res) {
        this.priceUnitList = res;
      }
    });
  }

  onAdd() {
    this.selectedItem = undefined;
    this.showTaskTypeForm = true;
  }

  onEdit() {
    this.showTaskTypeForm = true;
  }

  getByPage$(param: any): Observable<any> {
    return this.taskTypeService.getPage(param);
  }

  identify(): any {
    return this.selectedItem!.id;
  }

  toTableModel(item: any): TaskTypeModel {
    return item as TaskTypeModel;
  }

  onOpenConversionTable() {
    this.showConversionTable = true;
  }
}
