import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { DialogSize } from '@enum/dialog.enum';
import { PermissionEnum } from '@enum/permission.enum';
import { CommonHelper } from '../../../../shared/helper/common.helper';
import { SupplierTableModel } from '../../model/supplier-table.model';
import { SupplierService } from '../../service/supplier.service';

@Component({
  selector: 'app-supplier-view',
  templateUrl: './supplier-view.component.html',
  styleUrl: './supplier-view.component.scss',
})
export class SupplierViewComponent implements OnChanges {
  @Input() visible = false;
  @Input() item?: SupplierTableModel;
  @Output() visibleChange = new EventEmitter();
  @Output() reload = new EventEmitter();
  dialogSize = DialogSize;
  selectedTab = 1;
  permissionEnum = PermissionEnum;

  constructor(private supplierService: SupplierService) {}

  ngOnChanges(changes: SimpleChanges): void {}

  onClose() {
    this.visibleChange.emit(false);
  }

  hasPermission(per: string): boolean {
    return CommonHelper.hasPermission([per]);
  }

  onChangeTab($event: MouseEvent, number: number) {}

}
