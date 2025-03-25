import { Component, OnInit } from '@angular/core';
import { FormType } from '@enum/layout.type';
import { PermissionEnum } from '@enum/permission.enum';
import { ApiResponseModel } from '@model/base/api-response.model';
import { CurrencyModel } from '@model/currency/currency.model';
import { CurrencyService } from '@service/currency.service';
import { CurrencyTableColumns } from '../../config/currency.config';

@Component({
  selector: 'app-currency-manage',
  templateUrl: './currency-manage.component.html',
  styleUrl: './currency-manage.component.scss',
})
export class CurrencyManageComponent implements OnInit {
  columns = [...CurrencyTableColumns];
  data: CurrencyModel[] = [];
  selectedRow?: CurrencyModel;
  showCurrencyForm = false;
  showRateForm = false;
  rateFormMode = FormType.Create;
  showLog = false;

  constructor(private currencyService: CurrencyService) {}

  onAddCurrency() {
    this.selectedRow = undefined;
    this.showCurrencyForm = true;
  }

  ngOnInit() {
    this.getCurrencyList();
  }

  getCurrencyList() {
    this.currencyService.list().subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        this.data = res.data;
      }
    });
  }

  onSelectRow(row: CurrencyModel) {
    this.selectedRow = row;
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

  get permissionEnum() {
    return PermissionEnum;
  }
}
