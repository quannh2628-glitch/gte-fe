import { Component } from '@angular/core';
import { ConfirmDialogService } from '@service/confirm-dialog.service';
import { ToastService } from '@service/toast.service';
import { ITableLayoutComponent } from '../../../../../shared/component/itable-layout.component';
import { PerAMPMNoteTableColumns } from '../../../config/per-am-pm-note.config';
import { PerAMPMNoteModel } from '../../../model/view-performance.model';
import { SupplierProductionInfoService } from '../../../service/supplier-production-info.service';
import { TableColumModel } from '@model/base/table-colum.model';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-per-am-pm-notes',
  templateUrl: './per-am-pm-notes.component.html',
  styleUrl: './per-am-pm-notes.component.scss',
})
export class PerAmPmNotesComponent extends ITableLayoutComponent<PerAMPMNoteModel> {
  columns: TableColumModel[] = PerAMPMNoteTableColumns;
  deleteConfirmMessage = '';
  deleteSuccessMessage = '';
  override identify() {
    throw new Error('Method not implemented.');
  }
  override getByPage$(param: any): Observable<any> {
    throw new Error('Method not implemented.');
  }
  override toTableModel(item: any, index?: number): PerAMPMNoteModel {
    throw new Error('Method not implemented.');
  }
  constructor(service: SupplierProductionInfoService, toastService: ToastService, confirmService: ConfirmDialogService) {
    super(service, toastService, confirmService);
  }
}
