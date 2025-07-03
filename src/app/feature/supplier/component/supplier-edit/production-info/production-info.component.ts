import { Component, Input } from '@angular/core';
import { TableColumModel } from '@model/base/table-colum.model';
import { ConfirmDialogService } from '@service/confirm-dialog.service';
import { ToastService } from '@service/toast.service';
import { Observable } from 'rxjs';
import { ITableLayoutComponent } from '../../../../../shared/component/itable-layout.component';
import { ProductionInfoTableColumns } from '../../../config/production-info.config';
import { ProductionInfoTableModel } from '../../../model/production-info-table.model';
import { SupplierDetailModel } from '../../../model/supplier-detail.model';
import { SupplierTableModel } from '../../../model/supplier-table.model';
import { SupplierProductionInfoService } from '../../../service/supplier-production-info.service';

@Component({
  selector: 'app-production-info',
  templateUrl: './production-info.component.html',
  styleUrl: './production-info.component.scss',
})
export class ProductionInfoComponent extends ITableLayoutComponent<ProductionInfoTableModel> {
  @Input() supplier?: SupplierDetailModel;
  @Input() supplierTable?: SupplierTableModel;
  columns: TableColumModel[] = ProductionInfoTableColumns;
  deleteConfirmMessage = '';
  override deleteSuccessMessage = 'Production Info is deleted!';

  constructor(
    protected productionInfoService: SupplierProductionInfoService,
    protected override toastService: ToastService,
    protected override confirmService: ConfirmDialogService,
  ) {
    super(productionInfoService, toastService, confirmService);
  }

  override identify() {
    throw new Error('Method not implemented.');
  }

  override getByPage$(param: any): Observable<any> {
    const params = {
      ...param,
      supplierId: this.supplierTable!.id,
    };
    return this.productionInfoService.getPage(params);
  }

  override toTableModel(item: any, index?: number): ProductionInfoTableModel {
    return {
      ...item,
      no: this.first + (index || 0) + 1,
    } as ProductionInfoTableModel;
  }

  onAdd() {
    this.selectedItem = undefined;
    this.showForm = true;
  }

  onEdit(row: ProductionInfoTableModel) {
    this.selectedItem = row;
    this.showForm = true;
  }
}
