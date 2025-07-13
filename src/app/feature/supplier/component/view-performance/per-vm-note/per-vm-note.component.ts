import { Component, Input } from '@angular/core';
import { TableColumModel } from '@model/base/table-colum.model';
import { ConfirmDialogService } from '@service/confirm-dialog.service';
import { ToastService } from '@service/toast.service';
import { Observable } from 'rxjs';
import { ITableLayoutComponent } from '../../../../../shared/component/itable-layout.component';
import { PerVMNoteTableColumns } from '../../../config/per-vm-note.config';
import { SupplierTableModel } from '../../../model/supplier-table.model';
import { PerVMNoteModel } from '../../../model/view-performance.model';
import { SupplierProductionInfoService } from '../../../service/supplier-production-info.service';

@Component({
  selector: 'app-per-vm-note',
  templateUrl: './per-vm-note.component.html',
  styleUrl: './per-vm-note.component.scss',
})
export class PerVmNoteComponent extends ITableLayoutComponent<PerVMNoteModel> {
  @Input() supplier!: SupplierTableModel;
  columns: TableColumModel[] = PerVMNoteTableColumns;
  deleteConfirmMessage = '';
  deleteSuccessMessage = '';

  override identify() {
    throw new Error('Method not implemented.');
  }

  override getByPage$(param: any) {
    const body = {
      ...param,
      supplierId: this.supplier.id,
      type: 1,
    };
    return this.service.getPage(body);
  }

  override toTableModel(item: any, index?: number): PerVMNoteModel {
    return item as PerVMNoteModel;
  }

  constructor(service: SupplierProductionInfoService, toastService: ToastService, confirmService: ConfirmDialogService) {
    super(service, toastService, confirmService);
  }
}
