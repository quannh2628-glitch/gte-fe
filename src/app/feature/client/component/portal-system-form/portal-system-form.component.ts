import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { DialogSize } from '@enum/dialog.size';
import { ApiResponseModel } from '@model/base/api-response.model';
import { ClientTableModel } from '@model/client/client.model';
import { CrudService } from '@service/crud-service';
import { ToastService } from '@service/toast.service';

@Component({
  selector: 'app-portal-system-form',
  templateUrl: './portal-system-form.component.html',
  styleUrl: './portal-system-form.component.scss',
})
export class PortalSystemFormComponent implements OnChanges {
  @Input() visible = false;
  @Input() client!: ClientTableModel;
  @Input() item?: any;
  @Input() service!: CrudService;
  @Output() visibleChange = new EventEmitter<boolean>();
  @Output() reload = new EventEmitter();
  mForm: FormGroup;
  submitted = false;
  dialogSize = DialogSize;

  constructor(
    private fb: FormBuilder,
    private toastService: ToastService,
  ) {
    this.mForm = this.fb.group({
      name: ['', [Validators.required]],
      url: ['', [Validators.required]],
      userName: ['', [Validators.required]],
      password: ['', [Validators.required]],
      note: [''],
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    const { item } = changes;
    if (item && item.currentValue) {
      this.mForm.patchValue({
        ...this.item,
      });
    }
  }

  onClose() {
    this.visibleChange.emit(false);
  }

  onSave() {
    this.submitted = true;
    if (this.mForm.invalid) {
      return;
    }
    if (this.item) {
      this.service
        .update(this.item.id, {
          clientId: this.client.id,
          ...this.mForm.value,
        })
        .subscribe((res: ApiResponseModel) => {
          if (res.succeeded) {
            this.toastService.success('Record is updated!');
            this.onClose();
            this.reload.emit();
            return;
          }
          this.toastService.responseError(res);
        });
    } else {
      this.service
        .create({
          clientId: this.client.id,
          ...this.mForm.value,
        })
        .subscribe((res: ApiResponseModel) => {
          if (res.succeeded) {
            this.toastService.success('New record is created!');
            this.onClose();
            this.reload.emit();
            return;
          }
          this.toastService.responseError(res);
        });
    }
  }

  get name() {
    return this.mForm.get('name') as FormControl;
  }

  get url() {
    return this.mForm.get('url') as FormControl;
  }

  get userName() {
    return this.mForm.get('userName') as FormControl;
  }

  get password() {
    return this.mForm.get('password') as FormControl;
  }

  get note() {
    return this.mForm.get('note') as FormControl;
  }
}
