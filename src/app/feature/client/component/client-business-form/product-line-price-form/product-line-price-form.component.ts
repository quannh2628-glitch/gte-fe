import { Component, Input } from '@angular/core';
import { FormBuilder, FormControl, Validators } from '@angular/forms';
import { BusinessEndClientPriceModel } from '@model/client/business-end-client-price.model';
import { ClientTableModel } from '@model/client/client.model';
import { ClientBpProductLineService } from '@service/client/client-bp-product-line.service';
import { ConfirmDialogService } from '@service/confirm-dialog.service';
import { ToastService } from '@service/toast.service';
import * as _ from 'lodash';
import { IFormLayoutComponent } from '../../../../../shared/component/iform-layout.component';
import { DatetimeHelper } from '../../../../../shared/helper/datetime.helper';
import { ObjectHelper } from '../../../../../shared/helper/object.helper';
import { BusinessDataService } from '../../../service/business-data.service';

@Component({
  selector: 'app-product-line-price-form',
  templateUrl: './product-line-price-form.component.html',
  styleUrl: './product-line-price-form.component.scss',
})
export class ProductLinePriceFormComponent extends IFormLayoutComponent<BusinessEndClientPriceModel> {
  createdMessage = 'New record is created.';
  updatedMessage = 'Record is updated!';
  needDetail = true;
  needReload = true;

  @Input() client!: ClientTableModel;

  constructor(
    private clientBpProductLineService: ClientBpProductLineService,
    public businessDataService: BusinessDataService,
    fb: FormBuilder,
    toastService: ToastService,
    confirmService: ConfirmDialogService,
  ) {
    super(clientBpProductLineService, fb, toastService, confirmService);
  }

  initForm(): void {
    this.mForm = this.fb.group({
      productLine: [null],
      serviceTypeId: [null],
      serviceId: [null],
      expertiseId: [null],
      sourceLanguage: [null, [Validators.required]],
      targetLanguage: [null, [Validators.required]],
      unit: [null],
      unitPrice: [null, [Validators.required]],
      priceStatus: [null],
      effectiveDate: [null],
      note: [''],
    });
  }

  isChanged(): boolean {
    console.log(this.item, this._getBody());
    if (!this.detail && ObjectHelper.isTrulyEmpty(this._getBody())) {
      return false;
    }
    return !_.isEqual(this.detail, this._getBody());
  }

  _getBody() {
    if (this.item) {
      return {
        id: this.item.id,
        ...this.mForm.value,
        effectiveDate: DatetimeHelper.dateToDateStr(this.effectiveDate.value),
      };
    }
    return {
      ...this.mForm.value,
      effectiveDate: DatetimeHelper.dateToDateStr(this.effectiveDate.value),
    };
  }

  onSave() {
    this.submitted = true;
    if (this.mForm.invalid) {
      return;
    }
    const body = {
      clientId: this.client.id,
      ...this.mForm.value,
      effectiveDate: DatetimeHelper.dateToDateStr(this.effectiveDate.value),
    };
    this.item ? this.update(body) : this.create(body);
  }

  identify(): string | number {
    return this.item.id;
  }

  onGetDetailSuccess(data: any): void {
    this.mForm.reset();
    this.mForm.patchValue({
      ...this.detail,
      effectiveDate: DatetimeHelper.dateStrToDate(this.detail.effectiveDate),
    });
    this.sourceLanguage.setValue(this.detail.sourceLanguage);
    this.targetLanguage.setValue(this.detail.targetLanguage);
    this.unit.setValue(this.detail.unit);
  }

  toModel(data: any): BusinessEndClientPriceModel {
    return data as BusinessEndClientPriceModel;
  }

  get productLine() {
    return this.mForm.get('productLine') as FormControl;
  }

  get serviceTypeId() {
    return this.mForm.get('serviceTypeId') as FormControl;
  }

  get serviceId() {
    return this.mForm.get('serviceId') as FormControl;
  }

  get expertiseId() {
    return this.mForm.get('expertiseId') as FormControl;
  }

  get sourceLanguage() {
    return this.mForm.get('sourceLanguage') as FormControl;
  }

  get targetLanguage() {
    return this.mForm.get('targetLanguage') as FormControl;
  }

  get unit() {
    return this.mForm.get('unit') as FormControl;
  }

  get unitPrice() {
    return this.mForm.get('unitPrice') as FormControl;
  }

  get priceStatus() {
    return this.mForm.get('priceStatus') as FormControl;
  }

  get effectiveDate() {
    return this.mForm.get('effectiveDate') as FormControl;
  }

  get note() {
    return this.mForm.get('note') as FormControl;
  }
}
