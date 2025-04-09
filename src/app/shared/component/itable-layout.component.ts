import { Directive } from '@angular/core';
import { ApiResponseModel } from '@model/base/api-response.model';
import { FilterModel, SortModel } from '@model/base/filter.model';
import { TableColumModel } from '@model/base/table-colum.model';
import { ConfirmDialogService } from '@service/confirm-dialog.service';
import { CrudService } from '@service/crud-service';
import { ToastService } from '@service/toast.service';
import { Observable } from 'rxjs';

@Directive()
export abstract class ITableLayoutComponent<T> {
  protected dataSource: T[] = [];
  abstract columns: TableColumModel[];
  protected pageSize = 10;
  protected first = 0;
  protected totalRecords = 0;
  abstract filter: FilterModel;
  keyword = '';
  abstract sort: SortModel;
  showForm = false;
  selectedItem: any;
  deleteConfirmMessage = '';
  deleteSuccessMessage = '';

  abstract identify(): any;
  abstract $getByPage(param: any): Observable<any>;
  abstract toTableModel(item: any): any;

  protected constructor(
    protected service: CrudService,
    protected toastService: ToastService,
    protected mConfirmService: ConfirmDialogService,
  ) {}

  getByPage(event: any = null) {
    let pageIndex = this.first / this.pageSize + 1;
    if (event) {
      this.first = event.first;
      this.pageSize = event.rows;
      pageIndex = event.first / event.rows + 1;
    }
    const params = {
      pageNumber: pageIndex,
      pageSize: this.pageSize,
      searchText: this.keyword,
    };
    this.$getByPage(params).subscribe(
      (res: ApiResponseModel) => {
        if (res.succeeded) {
          this.dataSource = res.data.map((item: any) => this.toTableModel(item));
          this.totalRecords = res.total!;
          return;
        }
        this.toastService.error(res.message);
      },
      (error) => {
        this.toastService.error('');
      },
    );
  }

  onCreate() {
    this.selectedItem = undefined;
    this.showForm = true;
  }

  onEdit(item: any) {
    this.selectedItem = item;
    this.showForm = true;
  }

  onDelete(item: any) {
    this.selectedItem = item;
    this.mConfirmService.confirm(
      this.deleteConfirmMessage,
      () => this.accept(),
      () => this.notAccept(),
    );
  }

  accept() {
    this.service.delete(this.selectedItem[this.identify()]).subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        this.toastService.success(this.deleteSuccessMessage);
        this.getByPage();
        return;
      }
      this.toastService.error(res.message);
    });
  }

  notAccept() {
    this.selectedItem = undefined;
  }
}
