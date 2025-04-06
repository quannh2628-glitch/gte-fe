import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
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
    console.log(item);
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
            this.toastService.success('Update portal system successfully.');
            this.onClose();
            this.reload.emit();
            return;
          }
          this.toastService.error(res.message);
        });
    } else {
      this.service
        .create({
          clientId: this.client.id,
          ...this.mForm.value,
        })
        .subscribe((res: ApiResponseModel) => {
          if (res.succeeded) {
            this.toastService.success('Create portal system successfully.');
            this.onClose();
            this.reload.emit();
            return;
          }
          this.toastService.error(res.message);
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
