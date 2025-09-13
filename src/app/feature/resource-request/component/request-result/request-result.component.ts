import { AfterContentInit, Component, EventEmitter, Input, Output, TemplateRef, ViewChild } from '@angular/core';
import { RoleEnum } from '@enum/permission.enum';
import { ApiResponseModel } from '@model/base/api-response.model';
import { TableColumModel } from '@model/base/table-colum.model';
import { UserModel } from '@model/base/user.model';
import { FileModel } from '@model/file.model';
import { ConfirmDialogService } from '@service/confirm-dialog.service';
import { ToastService } from '@service/toast.service';
import { Observable } from 'rxjs';
import { ITableLayoutComponent } from '../../../../shared/component/itable-layout.component';
import { DownloadHelper } from '../../../../shared/helper/download.helper';
import { AppState } from '../../../../shared/state/app.state';
import { RequestResultTableColumns } from '../../config/request-result.config';
import { RequestResultTableModel } from '../../model/request-result.model';
import { ResourceRequestTableModel } from '../../model/resource-request.model';
import { RequestResultService } from '../../service/request-result.service';
import { ResourceRequestService } from '../../service/resource-request.service';

@Component({
  selector: 'app-request-result',
  templateUrl: './request-result.component.html',
  styleUrl: './request-result.component.scss',
})
export class RequestResultComponent extends ITableLayoutComponent<RequestResultTableModel> implements AfterContentInit {
  @Input() resourceRequest!: ResourceRequestTableModel;
  @Output() visibleChange = new EventEmitter<boolean>();
  columns: TableColumModel[] = RequestResultTableColumns;
  deleteConfirmMessage = '';
  deleteSuccessMessage = 'Result is deleted!';
  requestStatus: any = {
    4: 'Partially Deliver',
    5: 'Fully Deliver',
    6: 'No Resources',
  };
  @ViewChild('attachment', { static: true }) attachment!: TemplateRef<any>;
  @ViewChild('note', { static: true }) note!: TemplateRef<any>;
  user: UserModel;
  constructor(
    protected override service: RequestResultService,
    protected override toastService: ToastService,
    protected override confirmService: ConfirmDialogService,
    private resourceRequestService: ResourceRequestService,
    private appState: AppState,
  ) {
    super(service, toastService, confirmService);
    this.user = this.appState.profile()!;
  }

  ngAfterContentInit(): void {
    this.columns.forEach((col) => {
      if (col.field === 'attachment') {
        col.template = this.attachment;
      }
      if (col.field === 'vmNote') {
        col.template = this.note;
      }
    });
  }

  getByPage$(param: any): Observable<any> {
    const body = {
      ...param,
      requestId: this.resourceRequest.id,
    };
    return this.service.getPage(body);
  }

  identify(): any {
    return this.selectedItem?.id || '';
  }

  toTableModel(item: any, index: number | undefined): RequestResultTableModel {
    return item as RequestResultTableModel;
  }

  onEdit(row: any) {
    this.selectedItem = row;
    this.showForm = true;
  }

  onCreate() {
    this.selectedItem = undefined;
    this.showForm = true;
  }

  onSetStatus(number: number) {
    this.resourceRequestService.setStatus(this.resourceRequest.id, number).subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        this.toastService.success(`Request is set as '${this.requestStatus[number]}'`);
        return;
      }
      this.toastService.responseError(res);
    });
  }

  onClose() {
    this.visibleChange.emit(false);
  }

  onDownloadFile(attachment: FileModel) {
    if (!attachment.id) {
      return;
    }
    this.resourceRequestService.downloadFile(attachment.id).subscribe((blob: Blob) => {
      DownloadHelper.downloadFile(blob, attachment.name);
    });
  }

  get canCreate() {
    return (this.user.roles || []).includes(RoleEnum.VM);
  }
}
