import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { DialogSize } from '@enum/dialog.enum';
import { ApiResponseModel } from '@model/base/api-response.model';
import { ClientTableModel } from '@model/client/client.model';
import { ClientService } from '@service/client.service';
import { ToastService } from '@service/toast.service';

@Component({
  selector: 'app-invoicing-rating-form',
  templateUrl: './invoicing-rating-form.component.html',
  styleUrl: './invoicing-rating-form.component.scss',
})
export class InvoicingRatingFormComponent {
  @Input() visible = false;
  @Input() client?: ClientTableModel;
  @Output() visibleChange = new EventEmitter<boolean>();
  @Output() reload = new EventEmitter();
  @Output() savedRating = new EventEmitter<number>();

  mForm: FormGroup;
  submitted = false;
  dialogSize = DialogSize;

  constructor(
    private fb: FormBuilder,
    private clientService: ClientService,
    private toastService: ToastService,
  ) {
    this.mForm = this.fb.group({
      rate: [0, [Validators.required]],
      note: ['', [Validators.required]],
    });
  }

  onClose() {
    this.visibleChange.emit(false);
  }

  onSave() {
    this.submitted = true;
    if (this.mForm.invalid) {
      return;
    }
    this.clientService
      .saveClientIPRating({
        clientId: this.client?.id,
        ...this.mForm.value,
      })
      .subscribe((res: ApiResponseModel) => {
        if (res.succeeded) {
          this.toastService.success('Credit Rating is saved!');
          this.savedRating.emit(this.rate.value);
          this.visibleChange.emit(false);
          return;
        }
        this.toastService.responseError(res);
      });
  }

  get rate() {
    return this.mForm.get('rate') as FormControl;
  }

  get note() {
    return this.mForm.get('note') as FormControl;
  }
}
