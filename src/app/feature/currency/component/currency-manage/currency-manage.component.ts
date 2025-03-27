import { Component, OnInit } from '@angular/core';
import { ButtonType } from '@enum/button.type';
import { FormType } from '@enum/layout.type';
import { PermissionEnum } from '@enum/permission.enum';
import { SizeEnum } from '@enum/size.enum';
import { ApiResponseModel } from '@model/base/api-response.model';
import { PTableLoadModel } from '@model/base/p-table-load.model';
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
  first = 0;
  pageSize = 10;
  totalRecords = 0;
  selectedRow?: CurrencyModel;
  showCurrencyForm = false;
  showRateForm = false;
  rateFormMode = FormType.Create;
  showLog = false;
  buttonType = ButtonType;
  sizeEnum = SizeEnum;
  constructor(private currencyService: CurrencyService) {}

  onAddCurrency() {
    this.selectedRow = undefined;
    this.showCurrencyForm = true;
  }
  onEdit() {
    this.showCurrencyForm = true;
  }
  ngOnInit() {
    this.getCurrencyList();
  }

  getCurrencyList(event?: PTableLoadModel) {
    let pageNumber = 1;
    if (event) {
      this.pageSize = event.rows;
      pageNumber = Math.round(event.first / event.rows + 1);
    }
    this.currencyService.list(pageNumber, this.pageSize).subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        this.data = res.data as CurrencyModel[];
        this.totalRecords = res.total!;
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
