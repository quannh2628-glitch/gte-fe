import { Component, OnInit } from '@angular/core';
import { ApiResponseModel } from '@model/base/api-response.model';
import { OptionModel } from '@model/base/option.model';
import { TableColumModel } from '@model/base/table-colum.model';
import { DepartmentModel } from '@model/department/department.model';
import { DepartmentService } from '@service/department.service';
import { ConfirmDialogService } from '@service/confirm-dialog.service';
import { ToastService } from '@service/toast.service';
import { DepartmentTableColumns } from '../../config/department-management.config';

@Component({
  selector: 'app-department-manage',
  templateUrl: './department-manage.component.html',
  styleUrl: './department-manage.component.scss'
})
export class DepartmentManageComponent implements OnInit {
  data: DepartmentModel[] = [];
  columns: TableColumModel[] = [...DepartmentTableColumns];
  selectedRow?: DepartmentModel;
  showForm = false;

  constructor(
    private departmentService: DepartmentService,
    private toastService: ToastService,
  ) {
  }

  ngOnInit(): void {
    this.getDepartmentList();
  };

  public getDepartmentList() {
    this.departmentService.list().subscribe((res) => {
      if (res.succeeded) {
        this.data = res.data;
        return;
      }
      this.toastService.error(res.message);
    });
  }
}
