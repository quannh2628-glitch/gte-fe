import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { DialogSize } from '@enum/dialog.enum';
import { ActBtnCancel, ActBtnSave, ActionButtonModel } from '@model/base/action-button.model';
import { ApiResponseModel } from '@model/base/api-response.model';
import { OptionModel } from '@model/base/option.model';
import { ConfirmDialogService } from '@service/confirm-dialog.service';
import { StaffAvailabilityService } from '@service/staff-availability.service';
import { ToastService } from '@service/toast.service';

@Component({
  selector: 'app-availability-status-form',
  templateUrl: './availability-status-form.component.html',
  styleUrl: './availability-status-form.component.scss',
})
export class AvailabilityStatusFormComponent implements OnInit {
  @Input() user!: { fullName?: string; id?: string };
  @Input() visible = false;

  @Output() visibleChange = new EventEmitter<boolean>();
  statusList: OptionModel[] = [];
  actionList: ActionButtonModel[] = [
    { ...ActBtnSave, label: 'Submit', command: () => this.onSave() },
    { ...ActBtnCancel, command: () => this.onClose() },
  ];
  mForm: FormGroup;
  submitted = false;
  dialogSize = DialogSize;
  constructor(
    private fb: FormBuilder,
    private staffAvailabilityService: StaffAvailabilityService,
    private toastService: ToastService,
    private confirmService: ConfirmDialogService,
  ) {
    this.mForm = this.fb.group({
      status: ['', [Validators.required]],
    });
  }
  ngOnInit(): void {
    this.staffAvailabilityService.staffStatusDropDown().subscribe((res: ApiResponseModel) => {
      if (!res.succeeded) {
        this.toastService.responseError(res);
        return;
      }
      this.statusList = (res.data?.lastChangeStatus || []).map((i: any) => ({ label: i.text, value: i.value }));
    });
  }

  onClose() {
    if (this.isChanged()) {
      this.confirmService.confirmUnsave()?.subscribe((confirmed: boolean) => {
        if (confirmed) {
          this.visibleChange.emit(false);
          return;
        }
      });
    } else {
      this.visibleChange.emit(false);
    }
  }

  onSave() {
    this.submitted = true;
    if (this.mForm.invalid) {
      return;
    }
    const body = {
      lastChangeStatus: this.status.value,
    };
    this.staffAvailabilityService.setStatus(body).subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        this.visibleChange.emit(false);
        this.toastService.success('Status is updated!');
        return;
      }
      this.toastService.responseError(res);
    });
  }
  isChanged(): boolean {
    return !!this.status.value;
  }
  get status() {
    return this.mForm.get('status') as FormControl;
  }
}
