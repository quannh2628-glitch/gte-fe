import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ApiResponseModel } from '@model/base/api-response.model';
import { ToastService } from '@service/toast.service';
import { VpAnnouncementModel } from '@model/vp-announcement/vp-announcement.model';
import { VPAnnouncementService } from '@service/vp-announcement.service';
import { DatetimeHelper } from '../../../../shared/helper/datetime.helper';
@Component({
  selector: 'app-vendor-notify-form',
  templateUrl: './vendor-notify-form.component.html',
  styleUrl: './vendor-notify-form.component.scss'
})
export class VendorNotifyFormComponent implements OnChanges {
  @Input() visible = false;
  @Input() item?: VpAnnouncementModel;
  @Output() reload = new EventEmitter();
  @Output() visibleChange = new EventEmitter();
  mForm: FormGroup;
  submitted = false;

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

  constructor(
    private fb: FormBuilder,
    private vpAnnouncementService: VPAnnouncementService,
    private toastService: ToastService
  ) {
    this.mForm = this.fb.group({
      title: ['', [Validators.required]],
      validForm: [null, [Validators.required]],
      validTo: [null, [Validators.required]],
      content: [null, [Validators.required]]
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    const { item } = changes;
    if (item && item.currentValue) {
      this.vpAnnouncementService.get(this.item!.id!).subscribe((res: ApiResponseModel) => {
        if (res.succeeded) {
          this.mForm.patchValue({
            ...res.data,
            validForm: this.item && this.item?.validDate ? new Date(this.item.validDate) : null,
            validTo: this.item && this.item?.validDate ? new Date(this.item.expiredDate) : null
          });
          return;
        }
        this.toastService.error(res.message);
      });
    }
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
      content: this.mForm.value.content
    };

    const request = this.item
      ? this.vpAnnouncementService.update(this.item.id!, formData)
      : this.vpAnnouncementService.create(formData);

    request.subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        this.visibleChange.emit(false);
        this.reload.emit();
        this.toastService.success(this.item ? 'Updated successfully' : 'Created successfully');
      } else {
        this.toastService.error(res.message);
      }
    });
  }

  private formatDate(date: any): string {
    return DatetimeHelper.dateToDateStr(date) || '';
  }


  onClose() {
    this.visibleChange.emit(false);
  }
}
