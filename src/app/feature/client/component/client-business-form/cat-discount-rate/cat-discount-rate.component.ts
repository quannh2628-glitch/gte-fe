import { Component, Input, OnChanges } from '@angular/core';
import { FormBuilder, FormControl, Validators } from '@angular/forms';
import { BusinessCatDiscountRateModel } from '@model/client/business-cat-discount-rate.model';
import { ClientTableModel } from '@model/client/client.model';
import { ClientBpCatDiscountRateService } from '@service/client/client-bp-cat-discount-rate.service';
import { ConfirmDialogService } from '@service/confirm-dialog.service';
import { ToastService } from '@service/toast.service';
import * as _ from 'lodash';
import { IFormLayoutComponent } from '../../../../../shared/component/iform-layout.component';
import { ObjectHelper } from '../../../../../shared/helper/object.helper';

@Component({
  selector: 'app-cat-discount-rate',
  templateUrl: './cat-discount-rate.component.html',
  styleUrl: './cat-discount-rate.component.scss',
})
export class CatDiscountRateComponent extends IFormLayoutComponent<BusinessCatDiscountRateModel> implements OnChanges {
  createdMessage = 'New record is created.';
  updatedMessage = 'Record is updated!';
  needDetail = true;
  needReload = true;

  @Input() client!: ClientTableModel;

  identify(): string | number {
    return this.item?.id;
  }

  initForm(): void {
    this.mForm = this.fb.group({
      taskUnit: ['', [Validators.required]],
      task: ['', [Validators.required]],
      discountRate: ['', [Validators.required]],
      note: [''],
    });
  }

  onGetDetailSuccess(data: any): void {
    this.mForm.patchValue({
      ...this.detail,
    });
  }

  toModel(data: any): BusinessCatDiscountRateModel {
    return data as BusinessCatDiscountRateModel;
  }

  constructor(
    private clientBpCatDiscountRateService: ClientBpCatDiscountRateService,
    fb: FormBuilder,
    toastService: ToastService,
    confirmService: ConfirmDialogService,
  ) {
    super(clientBpCatDiscountRateService, fb, toastService, confirmService);
  }

  onSave() {
    this.submitted = true;
    if (this.mForm.invalid) {
      return;
    }
    const body = {
      clientId: this.client.id,
      ...this.mForm.value,
    };
    this.item ? this.update(body) : this.create(body);
  }

  override isChanged() {
    if (!this.item) {
      return !ObjectHelper.isTrulyEmpty(this.mForm.value);
    }

    if (
      _.isEqual(this.detail, {
        id: this.detail.id,
        ...this.mForm.value,
      })
    ) {
      return false;
    }
    return true;
  }

  get taskUnit() {
    return this.mForm.get('taskUnit') as FormControl;
  }

  get task() {
    return this.mForm.get('task') as FormControl;
  }

  get discountRate() {
    return this.mForm.get('discountRate') as FormControl;
  }

  get note() {
    return this.mForm.get('note') as FormControl;
  }
}
