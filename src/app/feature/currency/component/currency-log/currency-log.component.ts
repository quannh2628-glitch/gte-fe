import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { ApiResponseModel } from '@model/base/api-response.model';
import { CurrencyLogModel } from '@model/currency/currency-log.model';
import { CurrencyModel } from '@model/currency/currency.model';
import { CurrencyService } from '@service/currency.service';
import { ToastService } from '@service/toast.service';
import { SharedModule } from '../../../../shared/shared.module';
import { CurrencyLogTableColumns } from '../../config/currency.config';

@Component({
  selector: 'app-currency-log',
  standalone: true,
  imports: [ReactiveFormsModule, SharedModule],
  templateUrl: './currency-log.component.html',
  styleUrl: './currency-log.component.scss',
})
export class CurrencyLogComponent implements OnChanges {
  @Input() visible = false;
  @Input() item?: CurrencyModel;
  @Output() visibleChange = new EventEmitter<boolean>();
  columns = CurrencyLogTableColumns;
  data: CurrencyLogModel[] = [];
  constructor(
    private currencyService: CurrencyService,
    private toastService: ToastService,
  ) {}

  ngOnChanges(changes: SimpleChanges): void {
    const { item } = changes;
    if (item && item.currentValue) {
      this.currencyService.currencyLog(this.item!.id).subscribe((res: ApiResponseModel) => {
        if (res.succeeded) {
          this.data = res.data;
          return;
        }
        this.toastService.error(res.message);
      });
    }
  }
}
