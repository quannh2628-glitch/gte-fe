import { Component, EventEmitter, Input, Output } from '@angular/core';
import { DialogSize } from '@enum/dialog.enum';
import { ActBtnCancel, ActionButtonModel } from '@model/base/action-button.model';
import { TableColumModel } from '@model/base/table-colum.model';
import { BusinessKpiModel } from '@model/client/business-kpi.model';
import { ClientTableModel } from '@model/client/client.model';
import { BusinessKPITableColumns } from '../../../config/business-kpi.config';

@Component({
  selector: 'app-business-kpi',
  templateUrl: './business-kpi.component.html',
  styleUrl: './business-kpi.component.scss',
})
export class BusinessKpiComponent {
  @Input() visible = false;
  @Output() visibleChange: EventEmitter<boolean> = new EventEmitter();
  @Input() item?: ClientTableModel;
  columns: TableColumModel[] = BusinessKPITableColumns;
  data: BusinessKpiModel[] = [];
  actionList: ActionButtonModel[] = [{ ...ActBtnCancel, command: () => this.onClose() }];
  dialogSize = DialogSize;
  onClose() {
    this.visibleChange.emit(false);
  }
}
