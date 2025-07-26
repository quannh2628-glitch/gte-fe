import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { DialogSize } from '@enum/dialog.enum';
import { ApiResponseModel } from '@model/base/api-response.model';
import { ConfirmDialogService } from '@service/confirm-dialog.service';
import { ToastService } from '@service/toast.service';
import { ResourceRequestTableModel } from '../../model/resource-request.model';
import { ResourceRequestService } from '../../service/resource-request.service';

@Component({
  selector: 'app-cancel-request',
  templateUrl: './cancel-request.component.html',
  styleUrl: './cancel-request.component.scss',
})
export class CancelRequestComponent {
  @Input() visible = false;
  @Input() item?: ResourceRequestTableModel;

  @Output() visibleChange = new EventEmitter<boolean>();
  @Output() reload = new EventEmitter<void>();
  dialogSize = DialogSize;
  mForm: FormGroup;
  submitted = false;

  constructor(
    private fb: FormBuilder,
    private resourceRequestService: ResourceRequestService,
    private toastService: ToastService,
    private dialogService: ConfirmDialogService,
  ) {
    this.mForm = this.fb.group({
      reason: ['', [Validators.required]],
    });
  }

  onClose() {
    if (this.reason.value) {
      this.dialogService.confirmUnsave()?.subscribe((confirmed: boolean) => {
        if (confirmed) {
          this.visibleChange.emit(false);
        }
      });
      return;
    }
    this.visibleChange.emit(false);
  }

  onSave() {
    this.submitted = true;
    if (!this.mForm.valid) {
      return;
    }
    this.resourceRequestService.cancel(this.item!.id, this.reason.value).subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        this.toastService.success('Resource Request is canceled!');
        this.visibleChange.emit(false);
        this.reload.emit();
        return;
      }
      this.toastService.responseError(res);
    });
  }

  get reason() {
    return this.mForm.get('reason') as FormControl;
  }
}
