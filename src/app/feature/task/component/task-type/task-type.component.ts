import { Component } from '@angular/core';
import { TaskTypeService } from '@service/task-type.service';
import { ToastService } from '@service/toast.service';
import { TaskTypeTableColumns } from '../../config/task-type-table.columns';
import { TaskTypeModel } from '@model/task/task-type.model';
import { ApiResponseModel } from '@model/base/api-response.model';

@Component({
  selector: 'app-task-type',
  templateUrl: './task-type.component.html',
  styleUrl: './task-type.component.scss'
})
export class TaskTypeComponent {
  columns = [...TaskTypeTableColumns]
  data: TaskTypeModel[] = [];
  selectedRow?: TaskTypeModel;
  showTaskTypeForm: boolean = false;
  constructor(private taskTypeService: TaskTypeService) {
  }

  ngOnInit(){
    this.getTasType();
  }

  getTasType(){
    this.taskTypeService.list().subscribe((res: ApiResponseModel) => {
      if(res.succeeded) {
        this.data = res.data;
      }
    })
  }

  onAdd() {
    this.selectedRow = undefined;
    this.showTaskTypeForm = true;
  }

  onEdit() {

  }

  onDelete() {

  }
}
