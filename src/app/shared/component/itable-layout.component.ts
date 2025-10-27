import { Directive } from '@angular/core';
import { ButtonType } from '@enum/button.type';
import { DialogSize } from '@enum/dialog.enum';
import { PermissionEnum } from '@enum/permission.enum';
import { SizeEnum } from '@enum/size.enum';
import { TableMode } from '@enum/table.enum';
import { ApiResponseModel } from '@model/base/api-response.model';
import { ParamModel } from '@model/base/filter.model';
import { TableColumModel } from '@model/base/table-colum.model';
import { ConfirmDialogService } from '@service/confirm-dialog.service';
import { CrudService } from '@service/crud-service';
import { ToastService } from '@service/toast.service';
import { Observable } from 'rxjs';

@Directive()
export abstract class ITableLayoutComponent<T> {
  protected data: T[] = [];
  abstract columns: TableColumModel[];
  abstract deleteConfirmMessage: string | undefined;
  abstract deleteSuccessMessage: string;

  protected pageSize = 10;
  protected first = 0;
  protected totalRecords = 0;
  protected paging = true;
  keyword = '';
  showForm = false;
  selectedItem?: T;

  sizeEnum = SizeEnum;
  buttonType = ButtonType;
  permissionEnum = PermissionEnum;
  dialogSize = DialogSize;
  tableMode = TableMode;
  abstract identify(): any;

  abstract getByPage$(param: any): Observable<any>;

  abstract toTableModel(item: any, index?: number): T;

  protected constructor(
    protected service: CrudService,
    protected toastService: ToastService,
    protected confirmService: ConfirmDialogService,
  ) {}

  onFilter() {
    this.first = 0;
    this.getByPage();
  }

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
      searchText: this.keyword,
    };
    this.getByPage$(params).subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        this.data = res.data.map((item: any, index: number) => this.toTableModel(item, index));
        this.totalRecords = res.total!;
        return;
      }
      this.toastService.responseError(res);
    });
  }

  onDelete(item: any) {
    this.selectedItem = item;
    this.confirmService.confirmDelete().subscribe((confirmed: boolean) => {
      if (confirmed) {
        this.accept();
        return;
      }
      this.notAccept();
    });
  }

  accept() {
    this.service.delete(this.identify()).subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        this.toastService.success(this.deleteSuccessMessage);
        this.getByPage();
        return;
      }
      this.toastService.responseError(res);
    });
  }

  notAccept() {
    this.selectedItem = undefined;
  }
}
