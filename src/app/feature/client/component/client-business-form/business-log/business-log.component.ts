import { Component, EventEmitter, Input, OnChanges, Output } from '@angular/core';
import { ActBtnCancel, ActionButtonModel } from '@model/base/action-button.model';
import { TableColumModel } from '@model/base/table-colum.model';
import { BusinessLogModel } from '@model/client/business-log.model';
import { ClientTableModel } from '@model/client/client.model';
import { ClientBpLogService } from '@service/client/client-bp-log.service';
import { ConfirmDialogService } from '@service/confirm-dialog.service';
import { ToastService } from '@service/toast.service';
import { Observable } from 'rxjs';
import { ITableLayoutComponent } from '../../../../../shared/component/itable-layout.component';
import { BusinessLogTableColumns } from '../../../config/business-log.config';

@Component({
  selector: 'app-business-log',
  templateUrl: './business-log.component.html',
  styleUrl: './business-log.component.scss',
})
export class BusinessLogComponent extends ITableLayoutComponent<BusinessLogModel> {
  @Input() visible = false;
  @Output() visibleChange: EventEmitter<boolean> = new EventEmitter();
  @Input() client?: ClientTableModel;
  actionList: ActionButtonModel[] = [{ ...ActBtnCancel, command: () => this.onClose() }];
  columns: TableColumModel[] = [...BusinessLogTableColumns];

  deleteConfirmMessage = '';
  deleteSuccessMessage = '';

  getByPage$(param: any): Observable<any> {
    return this.clientBPLogService.getPage(this.client!.id, param.pageNumber, param.pageSize);
  }

  identify(): any {
    return this.selectedItem?.id;
  }

  toTableModel(item: any): BusinessLogModel {
    return item as BusinessLogModel;
  }

  constructor(
    private clientBPLogService: ClientBpLogService,
    toastService: ToastService,
    confirmService: ConfirmDialogService,
  ) {
    super(clientBPLogService, toastService, confirmService);
  }

  onClose() {
    this.visibleChange.emit(false);
  }
}
