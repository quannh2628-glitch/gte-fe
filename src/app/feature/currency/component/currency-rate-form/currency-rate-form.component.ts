import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { AbstractControl, FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { FormType } from '@enum/layout.type';
import { ApiResponseModel } from '@model/base/api-response.model';
import { CurrencyService } from '@service/currency.service';
import { ToastService } from '@service/toast.service';
import { DatetimeHelper } from '../../../../shared/helper/datetime.helper';

@Component({
  selector: 'app-currency-rate-form',
  templateUrl: './currency-rate-form.component.html',
  styleUrl: './currency-rate-form.component.scss',
})
export class CurrencyRateFormComponent implements OnChanges {
  @Input() mode = FormType.Create;
  @Input() visible = false;
  @Input() item?: any;

  mForm: FormGroup;
  submitted = false;
  isAction = true;
  @Output() visibleChange = new EventEmitter();
  @Output() reload = new EventEmitter();
  get exchangeList() {
    return this.mForm.get('exchangeList') as FormArray;
  }

  constructor(
    private fb: FormBuilder,
    private currencyService: CurrencyService,
    private toastService: ToastService,
  ) {
    this.mForm = this.fb.group({
      exchangeList: this.fb.array([]),
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    const { item, mode } = changes;
    if (item && item.currentValue) {
      this.currencyService.exchangeRateList(this.item.id).subscribe((res: ApiResponseModel) => {
        if (res.succeeded) {
          if (res.data.length === 0 || this.mode === FormType.Create) {
            this.onAddExchange();
            return;
          }
          if (this.mode === FormType.Update) {
            (res.data || []).forEach((item: any) => {
              this.exchangeList.push(
                this.fb.group({
                  id: [item.id],
                  value: [item.value, [Validators.required]],
                  effectiveFrom: [DatetimeHelper.dateStrToDate(item.effectiveFrom), [Validators.required]],
                }),
              );
            });
          }
        }
      });
    }
    if (mode && mode.currentValue) {
      this.isAction = this.mode === FormType.Create;
    }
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
    this.currencyService
      .createExchangeRate({
        currencyId: this.item.id,
        exchangeRates: (this.exchangeList.value || []).map((item: any) => ({
          ...item,
          effectiveFrom: DatetimeHelper.dateToDateStr(item.effectiveFrom),
        })),
      })
      .subscribe((res: ApiResponseModel) => {
        if (res.succeeded) {
          this.reload.emit();
          this.toastService.success('Save successfully');
          this.visibleChange.emit(false);
          return;
        }
        this.toastService.error(res.message);
      });
  }

  onClose() {
    this.reload.emit();
    this.visibleChange.emit(false);
  }

  onAddExchange() {
    this.exchangeList.push(
      this.fb.group({
        id: [],
        value: ['', [Validators.required]],
        effectiveFrom: [null, [Validators.required]],
      }),
    );
  }

  onRemoveExchange(idx: number) {
    this.exchangeList.removeAt(idx);
  }

  get dateFormat() {
    return DatetimeHelper.DATE_FORMAT;
  }

  get formType() {
    return FormType;
  }

  onSaveExchange(exchangeForm: AbstractControl<any>) {
    this.submitted = true;
    if (exchangeForm.invalid) {
      return;
    }
    const exchange = exchangeForm.value;
    this.currencyService
      .updateExchangeRate(exchange.id, {
        ...exchange,
        effectiveFrom: DatetimeHelper.dateToDateStr(exchange.effectiveFrom),
      })
      .subscribe((res: ApiResponseModel) => {
        if (res.succeeded) {
          this.toastService.success('Update successfully');
          return;
        }
        this.toastService.error(res.message);
      });
  }
}
