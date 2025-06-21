import { Component, OnChanges } from '@angular/core';
import { FormBuilder, FormControl, Validators } from '@angular/forms';
import { VpAnnouncementModel } from '@model/vp-announcement/vp-announcement.model';
import { ConfirmDialogService } from '@service/confirm-dialog.service';
import { ToastService } from '@service/toast.service';
import { VPAnnouncementService } from '@service/vp-announcement.service';
import * as _ from 'lodash';
import { IFormLayoutComponent } from '../../../../shared/component/iform-layout.component';
import { DatetimeHelper } from '../../../../shared/helper/datetime.helper';
import { ObjectHelper } from '../../../../shared/helper/object.helper';

@Component({
  selector: 'app-vendor-notify-form',
  templateUrl: './vendor-notify-form.component.html',
  styleUrl: './vendor-notify-form.component.scss',
})
export class VendorNotifyFormComponent extends IFormLayoutComponent<VpAnnouncementModel> implements OnChanges {
  needDetail = true;
  needReload = true;
  createdMessage = 'Announcement is created!';
  updatedMessage = 'Announcement is updated!';

  constructor(
    protected vpAnnouncementService: VPAnnouncementService,
    fb: FormBuilder,
    toastService: ToastService,
    confirmService: ConfirmDialogService,
  ) {
    super(vpAnnouncementService, fb, toastService, confirmService);
  }

  initForm(): void {
    this.mForm = this.fb.group({
      title: ['', [Validators.required]],
      validForm: [null, [Validators.required]],
      validTo: [null, [Validators.required]],
      content: [null, [Validators.required]],
    });
  }

  identify(): string | number {
    return this.item ? this.item.id : '';
  }

  toModel(data: any): any {
    return data as VpAnnouncementModel;
  }

  onGetDetailSuccess(): void {
    this.mForm.patchValue({
      ...this.detail,
      validForm: this.detail?.validDate ? new Date(this.item.validDate) : null,
      validTo: this.detail?.validDate ? new Date(this.item.expiredDate) : null,
    });
  }

  override isChanged(): boolean {
    if (!this.detail && ObjectHelper.isTrulyEmpty(this._getBody())) {
      return false;
    }
    return !_.isEqual(this.detail, this._getBody());
  }

  onSave() {
    this.submitted = true;
    if (this.mForm.invalid) {
      return;
    }

    const body = this._getBody();
    if (!this.item) {
      this.create(body);
      return;
    }
    this.update(body);
  }

  _getBody() {
    return {
      id: this.item ? this.item.id : '',
      title: this.mForm.value.title,
      validDate: DatetimeHelper.dateToDateStr(this.mForm.value.validForm),
      expiredDate: DatetimeHelper.dateToDateStr(this.mForm.value.validTo),
      content: this.mForm.value.content,
    };
  }

  get title() {
    return this.mForm.get('title') as FormControl;
  }

  get validForm() {
    return this.mForm.get('validForm') as FormControl;
  }

  get validTo() {
    return this.mForm.get('validTo') as FormControl;
  }

  get content() {
    return this.mForm.get('content') as FormControl;
  }
}
