import { Component, OnChanges } from '@angular/core';
import { FormBuilder, FormControl, Validators } from '@angular/forms';
import { EntityModel } from '@model/company-data/entity.model';
import { ConfirmDialogService } from '@service/confirm-dialog.service';
import { EntityService } from '@service/entity.service';
import { ToastService } from '@service/toast.service';
import * as _ from 'lodash';
import { IFormLayoutComponent } from '../../../../shared/component/iform-layout.component';
import { ObjectHelper } from '../../../../shared/helper/object.helper';

@Component({
  selector: 'app-entity-form',
  templateUrl: './entity-form.component.html',
  styleUrl: './entity-form.component.scss',
})
export class EntityFormComponent extends IFormLayoutComponent<EntityModel> implements OnChanges {
  createdMessage = 'Entity is created!';
  updatedMessage = 'Entity is updated!';
  needDetail = true;
  needReload = true;

  identify(): string | number {
    return this.item?.id;
  }

  initForm(): void {
    this.mForm = this.fb.group({
      id: [''],
      code: ['', [Validators.required]],
      name: ['', [Validators.required]],
      phoneNumber: ['', [Validators.required]],
      address: ['', [Validators.required]],
    });
  }

  onGetDetailSuccess(data: any): void {
    this.mForm.patchValue(this.detail);
  }

  toModel(data: any): EntityModel {
    return data as EntityModel;
  }

  constructor(
    private entityService: EntityService,
    fb: FormBuilder,
    toastService: ToastService,
    confirmService: ConfirmDialogService,
  ) {
    super(entityService, fb, toastService, confirmService);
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

  get code() {
    return this.mForm.get('code') as FormControl;
  }

  get phoneNumber() {
    return this.mForm.get('phoneNumber') as FormControl;
  }

  get address() {
    return this.mForm.get('address') as FormControl;
  }
}
