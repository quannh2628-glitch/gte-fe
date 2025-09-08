import { AfterContentInit, Component, Input, TemplateRef, ViewChild } from '@angular/core';
import { ConfirmDialogService } from '@service/confirm-dialog.service';
import { ToastService } from '@service/toast.service';
import { ITableLayoutComponent } from '../../../../../shared/component/itable-layout.component';
import { PerAMPMNoteTableColumns } from '../../../config/per-am-pm-note.config';
import { SupplierTableModel } from '../../../model/supplier-table.model';
import { PerAMPMNoteModel } from '../../../model/view-performance.model';
import { SupplierFeedbackService } from '../../../service/supplier-feedback.service';
import { SupplierProductionInfoService } from '../../../service/supplier-production-info.service';
import { TableColumModel } from '@model/base/table-colum.model';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-per-am-pm-notes',
  templateUrl: './per-am-pm-notes.component.html',
  styleUrl: './per-am-pm-notes.component.scss',
})
export class PerAmPmNotesComponent extends ITableLayoutComponent<PerAMPMNoteModel> implements AfterContentInit {
  @Input() supplier!: SupplierTableModel;
  @ViewChild('content', { static: true }) content!: TemplateRef<any>;
  columns: TableColumModel[] = PerAMPMNoteTableColumns;
  deleteConfirmMessage = '';
  deleteSuccessMessage = '';
  constructor(
    protected supplierFeedbackService: SupplierFeedbackService,
    toastService: ToastService,
    confirmService: ConfirmDialogService,
  ) {
    super(supplierFeedbackService, toastService, confirmService);
  }

  ngAfterContentInit(): void {
    this.columns.forEach((column) => {
      if (column.field === 'content') {
        column.template = this.content;
      }
    });
  }
  override identify() {
    throw new Error('Method not implemented.');
  }
  override getByPage$(param: any) {
    const body = {
      ...param,
      supplierId: this.supplier.id,
      type: 0,
    };
    return this.supplierFeedbackService.getPage(body);
  }
  override toTableModel(item: any, index?: number): PerAMPMNoteModel {
    return item as PerAMPMNoteModel;
  }
}
