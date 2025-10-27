import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { AbstractControl, FormArray, FormBuilder, Validators } from '@angular/forms';
import { FormType } from '@enum/layout.type';
import { ActBtnCancel, ActionButtonModel } from '@model/base/action-button.model';
import { ApiResponseModel } from '@model/base/api-response.model';
import { CurrencyRateModel } from '@model/currency/currency-rate.model';
import { ConfirmDialogService } from '@service/confirm-dialog.service';
import { CurrencyExchangeService } from '@service/currency-exchange.service';
import { ToastService } from '@service/toast.service';
import { IFormLayoutComponent } from '../../../../shared/component/iform-layout.component';
import { DatetimeHelper } from '../../../../shared/helper/datetime.helper';

@Component({
  selector: 'app-currency-rate-form',
  templateUrl: './currency-rate-form.component.html',
  styleUrl: './currency-rate-form.component.scss',
})
export class CurrencyRateFormComponent extends IFormLayoutComponent<CurrencyRateModel> implements OnChanges {
  isAction = true;
  @Input() mode = FormType.Create;

  createdMessage = 'Exchange rate is added!';
  updatedMessage = 'Exchange rate is updated!';
  needDetail = true;
  needReload = true;
  actionList: ActionButtonModel[] = [{ ...ActBtnCancel, command: () => this.onClose() }];
  identify(): string | number {
    return this.item.id;
  }

  initForm(): void {
    this.mForm = this.fb.group({
      exchangeList: this.fb.array([]),
    });
  }

  onGetDetailSuccess(data: CurrencyRateModel[]): void {
    if (data.length === 0 || this.mode === FormType.Create) {
      this.onAddExchange();
      return;
    }
    if (this.mode === FormType.Update) {
      (data || []).forEach((item: any) => {
        this.exchangeList.push(
          this.fb.group({
            id: [item.id],
            value: [item.value, [Validators.required]],
            valueUsd: [item.valueUsd, [Validators.required]],
            effectiveFrom: [DatetimeHelper.dateStrToDate(item.effectiveFrom), [Validators.required]],
          }),
        );
      });
    }
  }

  toModel(data: any): CurrencyRateModel {
    return data as CurrencyRateModel;
  }

  get exchangeList() {
    return this.mForm.get('exchangeList') as FormArray;
  }

  constructor(
    private currencyExchangeService: CurrencyExchangeService,
    fb: FormBuilder,
    toastService: ToastService,
    confirmService: ConfirmDialogService,
  ) {
    super(currencyExchangeService, fb, toastService, confirmService);
  }

  override ngOnChanges(changes: SimpleChanges): void {
    super.ngOnChanges(changes);
    const { item, mode } = changes;
    if (mode && mode.currentValue) {
      this.isAction = this.mode === FormType.Create;
    }
  }

  override isChanged(): boolean {
    return this.isAction;
  }

  onSave() {
    this.submitted = true;
    let formArrInvalid = false;
    this.exchangeList.controls.forEach((item) => {
      if (item.invalid) {
        formArrInvalid = true;
      }
    });
    if (formArrInvalid) {
      return;
    }
    const body = {
      currencyId: this.item.id,
      exchangeRates: (this.exchangeList.value || []).map((item: any) => ({
        ...item,
        effectiveFrom: DatetimeHelper.dateToDateStr(item.effectiveFrom),
      })),
    };
    this.create(body);
  }

  onAddExchange() {
    this.exchangeList.push(
      this.fb.group({
        id: [],
        value: [null, [Validators.required]],
        valueUsd: [null, [Validators.required]],
        effectiveFrom: [null, [Validators.required]],
      }),
    );
  }

  onRemoveExchange(idx: number) {
    this.exchangeList.removeAt(idx);
  }

  onSaveExchange(exchangeForm: AbstractControl<any>) {
    this.submitted = true;
    if (exchangeForm.invalid) {
      return;
    }
    const exchange = exchangeForm.value;
    this.currencyExchangeService
      .update(exchange.id, {
        ...exchange,
        effectiveFrom: DatetimeHelper.dateToDateStr(exchange.effectiveFrom),
      })
      .subscribe((res: ApiResponseModel) => {
        if (res.succeeded) {
          this.toastService.success('Exchange rate is updated!');
          return;
        }
        this.toastService.responseError(res);
      });
  }
}
