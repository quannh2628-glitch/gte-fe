import { Component, OnInit } from '@angular/core';
import { FormType } from '@enum/layout.type';
import { CurrencyModel } from '@model/currency/currency.model';
import { ConfirmDialogService } from '@service/confirm-dialog.service';
import { CurrencyService } from '@service/currency.service';
import { ToastService } from '@service/toast.service';
import { Observable } from 'rxjs';
import { ITableLayoutComponent } from '../../../../shared/component/itable-layout.component';
import { CurrencyTableColumns } from '../../config/currency.config';

@Component({
  selector: 'app-currency-manage',
  templateUrl: './currency-manage.component.html',
  styleUrl: './currency-manage.component.scss',
})
export class CurrencyManageComponent extends ITableLayoutComponent<CurrencyModel> implements OnInit {
  deleteConfirmMessage = 'Are you sure you want to delete this item?';
  deleteSuccessMessage = 'Delete successfully';

  columns = [...CurrencyTableColumns];

  showCurrencyForm = false;
  showRateForm = false;
  rateFormMode = FormType.Create;
  showLog = false;

  getByPage$(param: any): Observable<any> {
    return this.currencyService.getPage(param);
  }

  identify(): any {
    return this.selectedItem?.id;
  }

  toTableModel(item: any): CurrencyModel {
    return item as CurrencyModel;
  }

  ngOnInit(): void {}

  constructor(
    private currencyService: CurrencyService,
    toastService: ToastService,
    confirmService: ConfirmDialogService,
  ) {
    super(currencyService, toastService, confirmService);
  }

  onAddCurrency() {
    this.selectedItem = undefined;
    this.showCurrencyForm = true;
  }

  onEdit() {
    this.showCurrencyForm = true;
  }

  onAddRate() {
    this.rateFormMode = FormType.Create;
    this.showRateForm = true;
  }

  onEditRate() {
    this.rateFormMode = FormType.Update;
    this.showRateForm = true;
  }

  onShowLog() {
    this.showLog = true;
  }
}
