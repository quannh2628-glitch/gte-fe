import { Component, OnChanges } from '@angular/core';
import { FormBuilder, FormControl, Validators } from '@angular/forms';
import { DialogSize } from '@enum/dialog.size';
import { VpAnnouncementModel } from '@model/vp-announcement/vp-announcement.model';
import { ConfirmDialogService } from '@service/confirm-dialog.service';
import { ToastService } from '@service/toast.service';
import { VPAnnouncementService } from '@service/vp-announcement.service';
import { IFormLayoutComponent } from '../../../../shared/component/iform-layout.component';
import { DatetimeHelper } from '../../../../shared/helper/datetime.helper';

@Component({
  selector: 'app-vendor-notify-form',
  templateUrl: './vendor-notify-form.component.html',
  styleUrl: './vendor-notify-form.component.scss',
})
export class VendorNotifyFormComponent extends IFormLayoutComponent<VpAnnouncementModel> implements OnChanges {
  dialogSize = DialogSize;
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
      validForm: this.detail && this.detail.validDate ? new Date(this.item.validDate) : null,
      validTo: this.detail && this.detail.validDate ? new Date(this.item.expiredDate) : null,
    });
  }

  onSave() {
    this.submitted = true;
    if (this.mForm.invalid) {
      return;
    }

    const formData: VpAnnouncementModel = {
      id: this.item ? this.item.id : '',
      title: this.mForm.value.title,
      validDate: this.formatDate(this.mForm.value.validForm),
      expiredDate: this.formatDate(this.mForm.value.validTo),
      content: this.mForm.value.content,
    };
    if (!this.item) {
      this.create(formData);
      return;
    }
    this.update(formData);
  }

  private formatDate(date: any): string {
    return DatetimeHelper.dateToDateStr(date) || '';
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
