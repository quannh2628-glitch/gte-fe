import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { DialogSize } from '@enum/dialog.enum';
import { ActBtnCancel, ActionButtonModel } from '@model/base/action-button.model';
import { ApiResponseModel } from '@model/base/api-response.model';
import { TableColumModel } from '@model/base/table-colum.model';
import { ClientTableModel } from '@model/client/client.model';
import { ProductionHistoryModel } from '@model/client/production-history.model';
import { ClientService } from '@service/client.service';
import { ToastService } from '@service/toast.service';
import { ProductionHistoryTableColumns } from '../../../config/production-history.config';

@Component({
  selector: 'app-production-history',
  templateUrl: './production-history.component.html',
  styleUrl: './production-history.component.scss',
})
export class ProductionHistoryComponent implements OnChanges {
  @Input() visible = false;
  @Input() item?: ClientTableModel;
  @Output() visibleChange = new EventEmitter<boolean>();
  @Output() reload = new EventEmitter();
  columns: TableColumModel[] = [...ProductionHistoryTableColumns];
  data: ProductionHistoryModel[] = [];
  first = 0;
  pageSize = 10;
  totalRecords = 0;
  actionList: ActionButtonModel[] = [{ ...ActBtnCancel, command: () => this.onClose() }];
  dialogSize = DialogSize;

  constructor(
    private clientService: ClientService,
    private toastService: ToastService,
  ) {}

  onClose() {
    this.visibleChange.emit(false);
  }

  onSave() {}

  ngOnChanges(changes: SimpleChanges): void {
    const { item } = changes;
    if (!item || !item.currentValue) return;
    this.getData();
  }

  getData() {
    this.clientService.getClientPPHistoryList(this.item!.id).subscribe((res: ApiResponseModel) => {
      if (!res.succeeded) {
        this.toastService.responseError(res);
        return;
      }
      this.data = res.data as ProductionHistoryModel[];
      this.totalRecords = res.total!;
    });
  }
}
