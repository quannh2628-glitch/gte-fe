import { Component, OnInit } from '@angular/core';
import { DepartmentModel } from '@model/company-data/department.model';
import { ConfirmDialogService } from '@service/confirm-dialog.service';
import { DepartmentService } from '@service/department.service';
import { ToastService } from '@service/toast.service';
import { Observable } from 'rxjs';
import { ITableLayoutComponent } from '../../../../shared/component/itable-layout.component';
import { DepartmentTableColumns } from '../../config/department.config';

@Component({
  selector: 'app-department',
  templateUrl: './department.component.html',
  styleUrl: './department.component.scss',
})
export class DepartmentComponent extends ITableLayoutComponent<DepartmentModel> implements OnInit {
  deleteConfirmMessage = '';
  deleteSuccessMessage = '';
  columns = DepartmentTableColumns;
  selectedRow?: DepartmentModel;

  constructor(
    private departmentService: DepartmentService,
    toastService: ToastService,
    confirmService: ConfirmDialogService,
  ) {
    super(departmentService, toastService, confirmService);
  }

  ngOnInit(): void {}

  getByPage$(param: any): Observable<any> {
    return this.departmentService.getPage(param.pageNumber, param.pageSize);
  }

  identify(): any {
    return this.selectedItem?.id;
  }

  toTableModel(item: any): DepartmentModel {
    return item as DepartmentModel;
  }
}
