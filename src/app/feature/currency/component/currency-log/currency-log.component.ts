import { AfterContentInit, Component, EventEmitter, Input, OnChanges, Output, SimpleChanges, TemplateRef, ViewChild } from '@angular/core';
import { DialogSize } from '@enum/dialog.size';
import { ActBtnCancel, ActionButtonModel } from '@model/base/action-button.model';
import { ApiResponseModel } from '@model/base/api-response.model';
import { CurrencyLogModel } from '@model/currency/currency-log.model';
import { CurrencyModel } from '@model/currency/currency.model';
import { CurrencyService } from '@service/currency.service';
import { ToastService } from '@service/toast.service';
import { CurrencyLogTableColumns } from '../../config/currency.config';

@Component({
  selector: 'app-currency-log',
  templateUrl: './currency-log.component.html',
  styleUrl: './currency-log.component.scss',
})
export class CurrencyLogComponent implements OnChanges, AfterContentInit {
  @Input() visible = false;
  @Input() item?: CurrencyModel;
  @Output() visibleChange = new EventEmitter<boolean>();

  columns = CurrencyLogTableColumns;
  data: CurrencyLogModel[] = [];
  dialogSize = DialogSize;
  actionList: ActionButtonModel[] = [{ ...ActBtnCancel, command: () => this.onClose() }];
  @ViewChild('logTemplate', { static: true }) logTemplate?: TemplateRef<any>;

  constructor(
    private currencyService: CurrencyService,
    private toastService: ToastService,
  ) {}

  ngOnChanges(changes: SimpleChanges): void {
    const { item } = changes;
    if (item && item.currentValue) {
      this.currencyService.currencyLog(this.item!.id).subscribe((res: ApiResponseModel) => {
        if (res.succeeded) {
          this.data = (res.data || []).map((item: CurrencyLogModel) => ({
            ...item,
            logs: item.log.split('\n'),
          }));
          return;
        }
        this.toastService.responseError(res);
      });
    }
  }

  ngAfterContentInit(): void {
    this.columns.forEach((column) => {
      if (column.field === 'log') {
        column.template = this.logTemplate;
      }
    });
  }

  onClose() {
    this.visibleChange.emit(false);
  }
  protected readonly DialogSize = DialogSize;
}
