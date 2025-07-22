import { Component } from '@angular/core';
import { ButtonType } from '@enum/button.type';
import { ApiResponseModel } from '@model/base/api-response.model';
import { ParamModel } from '@model/base/filter.model';
import { TableColumModel } from '@model/base/table-colum.model';
import { UserModel } from '@model/base/user.model';
import { ConfirmDialogService } from '@service/confirm-dialog.service';
import { ToastService } from '@service/toast.service';
import { AppState } from '../../../../shared/state/app.state';
import { ResourceRequestTableColumns } from '../../config/resource-request.config';
import { ResourceRequestTableModel } from '../../model/resource-request.model';
import { ResourceRequestService } from '../../service/resource-request.service';

@Component({
  selector: 'app-resource-request-manage',
  templateUrl: './resource-request-manage.component.html',
  styleUrl: './resource-request-manage.component.scss',
})
export class ResourceRequestManageComponent {
  columns: TableColumModel[] = ResourceRequestTableColumns;
  data: ResourceRequestTableModel[] = [];
  selectedItem?: ResourceRequestTableModel;
  pageSize = 10;
  first = 0;
  totalRecords = 0;
  user: UserModel;
  buttonType = ButtonType;
  showForm = false;
  constructor(
    private appState: AppState,
    private toastService: ToastService,
    private confirmService: ConfirmDialogService,
    private service: ResourceRequestService,
  ) {
    this.user = this.appState.profile()!;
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
    };
    this.service.getByPage(params).subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        this.data = res.data as ResourceRequestTableModel[];
        this.totalRecords = res.total!;
        return;
      }
      this.toastService.responseError(res);
    });
  }

  onCreate() {
    this.showForm = true;
  }
}
