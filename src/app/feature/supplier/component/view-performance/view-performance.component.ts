import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { ButtonType } from '@enum/button.type';
import { ApiResponseModel } from '@model/base/api-response.model';
import { ToastService } from '@service/toast.service';
import { SupplierPerformanceModel } from '../../model/supplier-detail.model';
import { SupplierService } from '../../service/supplier.service';

@Component({
  selector: 'app-view-performance',
  templateUrl: './view-performance.component.html',
  styleUrl: './view-performance.component.scss',
})
export class ViewPerformanceComponent implements OnChanges {
  @Input() item: any;
  @Output() visibleChange = new EventEmitter();
  @Output() reload = new EventEmitter();
  buttonType = ButtonType;
  detail?: SupplierPerformanceModel;

  constructor(
    private supplierService: SupplierService,
    private toastService: ToastService,
  ) {}

  ngOnChanges(changes: SimpleChanges): void {
    const { item } = changes;
    if (item && item.currentValue) {
      this.supplierService.getPerformance(this.item.id).subscribe((res: ApiResponseModel) => {
        if (res.succeeded) {
          this.detail = res.data as SupplierPerformanceModel;
          return;
        }
        this.toastService.responseError(res);
      });
    }
  }

  onClose() {
    this.visibleChange.emit(false);
  }
}
