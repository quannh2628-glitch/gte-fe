import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ApiResponseModel } from '@model/base/api-response.model';
import { EntityModel } from '@model/company-data/entity.model';
import { EntityService } from '@service/entity.service';
import { ToastService } from '@service/toast.service';

@Component({
  selector: 'app-entity-form',
  templateUrl: './entity-form.component.html',
  styleUrl: './entity-form.component.scss',
})
export class EntityFormComponent implements OnChanges {
  @Input() visible = false;
  @Input() item?: EntityModel;
  @Output() visibleChange = new EventEmitter<boolean>();
  @Output() reload = new EventEmitter();
  mForm: FormGroup;
  submitted = false;
  detail?: EntityModel;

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

  constructor(
    private fb: FormBuilder,
    private entityService: EntityService,
    private toastService: ToastService,
  ) {
    this.mForm = this.fb.group({
      code: ['', [Validators.required]],
      name: ['', [Validators.required]],
      phoneNumber: ['', [Validators.required]],
      address: ['', [Validators.required]],
    });
  }
  ngOnChanges(changes: SimpleChanges): void {
    const { item } = changes;
    if (item && item.currentValue) {
      this.entityService.get(this.item!.id!).subscribe((res: ApiResponseModel) => {
        if (res.succeeded) {
          this.detail = res.data as EntityModel;
          this.mForm.patchValue(this.detail);
          return;
        }
        this.toastService.error(res.message);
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
      this.entityService.update(this.item.id!, this.mForm.value).subscribe((res: ApiResponseModel) => {
        if (res.succeeded) {
          this.visibleChange.emit(false);
          this.toastService.success('Updated successfully');
          this.reload.emit();
          return;
        }
        this.toastService.error(res.message);
      });
      return;
    }
    this.entityService.create(this.mForm.value).subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        this.visibleChange.emit(false);
        this.toastService.success('Created successfully');
        this.reload.emit();
        return;
      }
      this.toastService.error(res.message);
    });
  }
}
