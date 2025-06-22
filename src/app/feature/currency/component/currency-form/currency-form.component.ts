import { Component, OnChanges } from '@angular/core';
import { FormBuilder, FormControl, Validators } from '@angular/forms';
import { CurrencyModel } from '@model/currency/currency.model';
import { ConfirmDialogService } from '@service/confirm-dialog.service';
import { CurrencyService } from '@service/currency.service';
import { ToastService } from '@service/toast.service';
import * as _ from 'lodash';
import { IFormLayoutComponent } from '../../../../shared/component/iform-layout.component';
import { ObjectHelper } from '../../../../shared/helper/object.helper';

@Component({
  selector: 'app-currency-form',
  templateUrl: './currency-form.component.html',
  styleUrl: './currency-form.component.scss',
})
export class CurrencyFormComponent extends IFormLayoutComponent<CurrencyModel> implements OnChanges {
  createdMessage = 'Currency is created!';
  updatedMessage = 'Currency is updated!';
  needDetail = true;
  needReload = true;

  identify(): string | number {
    return this.item.id;
  }

  initForm(): void {
    this.mForm = this.fb.group({
      id: [''],
      name: ['', [Validators.required]],
    });
  }

  onGetDetailSuccess(): void {
    this.mForm.patchValue(this.detail!);
  }

  toModel(data: any): CurrencyModel {
    return data as CurrencyModel;
  }

  constructor(
    private currencyService: CurrencyService,
    fb: FormBuilder,
    toastService: ToastService,
    confirmService: ConfirmDialogService,
  ) {
    super(currencyService, fb, toastService, confirmService);
  }

  override isChanged(): boolean {
    if (!this.detail && ObjectHelper.isTrulyEmpty(this.mForm.value)) {
      return false;
    }
    return !_.isEqual(this.detail, this.mForm.value);
  }

  onSave() {
    this.submitted = true;
    if (this.mForm.invalid) {
      return;
    }
    this.item ? this.update() : this.create();
  }

  get name() {
    return this.mForm.get('name') as FormControl;
  }
}
