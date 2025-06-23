import { Component, OnInit } from '@angular/core';
import { ButtonType } from '@enum/button.type';
import { ApiResponseModel } from '@model/base/api-response.model';
import { ParamModel } from '@model/base/filter.model';
import { ConfirmDialogService } from '@service/confirm-dialog.service';
import { ToastService } from '@service/toast.service';
import { ITableLayoutComponent } from '../../../../shared/component/itable-layout.component';
import { SupplierTableColumns } from '../../config/supplier-table.config';
import { SupplierTableModel } from '../../model/supplier-table.model';
import { TableColumModel } from '@model/base/table-colum.model';
import { Observable } from 'rxjs';
import { SupplierService } from '../../service/supplier.service';

@Component({
  selector: 'app-supplier-manage',
  templateUrl: './supplier-manage.component.html',
  styleUrl: './supplier-manage.component.scss',
})
export class SupplierManageComponent implements OnInit {
  columns: TableColumModel[] = SupplierTableColumns;
  data: SupplierTableModel[] = [];
  selectedItem?: SupplierTableModel;
  pageSize = 10;
  first = 0;
  totalRecords = 0;

  buttonType = ButtonType;
  showSupplierForm = false;

  constructor(
    private supplierService: SupplierService,
    private toastService: ToastService,
    private confirmService: ConfirmDialogService,
  ) {}
  ngOnInit(): void {}

  getByPage(event: any = null) {
    let pageIndex = this.first / this.pageSize + 1;
    if (event) {
      this.first = event.first;
      this.pageSize = event.rows;
      pageIndex = event.first / event.rows + 1;
    }
    const params: ParamModel = {
      pageNumber: pageIndex,
      pageSize: this.pageSize,
    };
    this.supplierService.getPage(params).subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        this.data = [];
        this.totalRecords = res.total!;
        return;
      }
      this.toastService.responseError(res);
    });
  }

  onAdd() {
    this.selectedItem = undefined;
    this.showSupplierForm = true;
  }
}
