import { Component, Input } from '@angular/core';
import { TableColumModel } from '@model/base/table-colum.model';
import { ConfirmDialogService } from '@service/confirm-dialog.service';
import { ToastService } from '@service/toast.service';
import { Observable } from 'rxjs';
import { ITableLayoutComponent } from '../../../../shared/component/itable-layout.component';
import { RequestResultTableColumns } from '../../config/request-result.config';
import { RequestResultTableModel } from '../../model/request-result.model';
import { ResourceRequestTableModel } from '../../model/resource-request.model';
import { RequestResultService } from '../../service/request-result.service';

@Component({
  selector: 'app-request-result',
  templateUrl: './request-result.component.html',
  styleUrl: './request-result.component.scss',
})
export class RequestResultComponent extends ITableLayoutComponent<RequestResultTableModel> {
  @Input() resourceRequest!: ResourceRequestTableModel;
  columns: TableColumModel[] = RequestResultTableColumns;
  deleteConfirmMessage = '';
  deleteSuccessMessage = '';

  constructor(
    protected override service: RequestResultService,
    protected override toastService: ToastService,
    protected override confirmService: ConfirmDialogService,
  ) {
    super(service, toastService, confirmService);
  }

  getByPage$(param: any): Observable<any> {
    const body = {
      ...param,
      requestId: this.resourceRequest.id,
    };
    return this.service.getPage(body);
  }

  identify(): any {}

  toTableModel(item: any, index: number | undefined): RequestResultTableModel {
    return item as RequestResultTableModel;
  }

  onEdit(row: any) {}

  onCreate() {
    this.selectedItem = undefined;
    this.showForm = true;
  }

  onSetStatus(number: number) {}
}
