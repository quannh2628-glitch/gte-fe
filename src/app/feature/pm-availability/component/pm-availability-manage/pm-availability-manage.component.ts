import { Component } from '@angular/core';
import { TableColumModel } from '@model/base/table-colum.model';
import { ConfirmDialogService } from '@service/confirm-dialog.service';
import { ToastService } from '@service/toast.service';
import { Observable } from 'rxjs';
import { ITableLayoutComponent } from '../../../../shared/component/itable-layout.component';
import { PMAvailabilityTableColumns } from '../../config/pm-availability.config';
import { PMAvailabilityTableModel } from '../../model/pm-availability.model';
import { PMAvailabilityService } from '../../service/pm-availability.service';

@Component({
  selector: 'app-pm-availability-manage',
  templateUrl: './pm-availability-manage.component.html',
  styleUrl: './pm-availability-manage.component.scss',
})
export class PmAvailabilityManageComponent extends ITableLayoutComponent<PMAvailabilityTableModel> {
  columns: TableColumModel[] = PMAvailabilityTableColumns;
  override deleteConfirmMessage = '';
  override deleteSuccessMessage = '';

  showAvailabilityForm = false;
  constructor(
    protected override service: PMAvailabilityService,
    protected override toastService: ToastService,
    protected override confirmService: ConfirmDialogService,
  ) {
    super(service, toastService, confirmService);
  }
  override identify() {
    throw new Error('Method not implemented.');
  }
  override getByPage$(param: any): Observable<any> {
    throw new Error('Method not implemented.');
  }
  override toTableModel(item: any, index?: number): PMAvailabilityTableModel {
    return item as PMAvailabilityTableModel;
  }

  onUpdatePMStatus() {
    this.showAvailabilityForm = true;
  }
}
