import { Component } from '@angular/core';
import { SizeEnum } from '@enum/size.enum';
import { TableColumModel } from '@model/base/table-colum.model';
import { ConfirmDialogService } from '@service/confirm-dialog.service';
import { ToastService } from '@service/toast.service';
import { Observable } from 'rxjs';
import { ITableLayoutComponent } from '../../../../../shared/component/itable-layout.component';
import { ProductionInfoTableColumns } from '../../../config/production-info.config';
import { ProductionInfoTableModel } from '../../../model/production-info-table.model';
import { SupplierProductionInfoService } from '../../../service/supplier-production-info.service';

@Component({
  selector: 'app-production-info',
  templateUrl: './production-info.component.html',
  styleUrl: './production-info.component.scss',
})
export class ProductionInfoComponent extends ITableLayoutComponent<ProductionInfoTableModel> {
  columns: TableColumModel[] = ProductionInfoTableColumns;
  deleteConfirmMessage = '';
  override deleteSuccessMessage = 'Production Info is deleted!';
  constructor(productionInfoService: SupplierProductionInfoService, toastService: ToastService, confirmService: ConfirmDialogService) {
    super(productionInfoService, toastService, confirmService);
  }

  override identify() {
    throw new Error('Method not implemented.');
  }

  override getByPage$(param: any): Observable<any> {
    throw new Error('Method not implemented.');
  }

  override toTableModel(item: any, index?: number): ProductionInfoTableModel {
    throw new Error('Method not implemented.');
  }

  onAdd() {
    this.selectedItem = undefined;
    this.showForm = true;
  }
}
