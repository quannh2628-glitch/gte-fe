import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ApiResponseModel } from '@model/base/api-response.model';
import { BusinessCatDiscountRateModel } from '@model/client/business-cat-discount-rate.model';
import { ClientTableModel } from '@model/client/client.model';
import { ClientBpCatDiscountRateService } from '@service/client/client-bp-cat-discount-rate.service';
import { ToastService } from '@service/toast.service';

@Component({
  selector: 'app-cat-discount-rate',
  templateUrl: './cat-discount-rate.component.html',
  styleUrl: './cat-discount-rate.component.scss',
})
export class CatDiscountRateComponent implements OnChanges {
  @Input() visible = false;
  @Input() client!: ClientTableModel;
  @Input() item?: BusinessCatDiscountRateModel;
  @Output() visibleChange = new EventEmitter<boolean>();
  @Output() reload = new EventEmitter();
  mForm: FormGroup;
  submitted = false;
  detail?: BusinessCatDiscountRateModel;
  constructor(
    private fb: FormBuilder,
    private clientBpCatDiscountRateService: ClientBpCatDiscountRateService,
    private toastService: ToastService,
  ) {
    this.mForm = fb.group({
      taskUnit: ['', [Validators.required]],
      task: ['', [Validators.required]],
      discountRate: ['', [Validators.required]],
      note: [''],
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    const { item } = changes;
    if (!item || !item.currentValue) {
      return;
    }
    this.clientBpCatDiscountRateService.getById(this.item!.id).subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        this.mForm.patchValue({
          ...res.data,
        });
        return;
      }
      this.toastService.error(res.message);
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
    const body = {
      clientId: this.client.id,
      ...this.mForm.value,
    };
    if (this.item) {
      this.clientBpCatDiscountRateService.update(this.item.id, body).subscribe((res: ApiResponseModel) => {
        if (res.succeeded) {
          this.toastService.success('Update successful');
          this.reload.emit();
          this.onClose();
          return;
        }
        this.toastService.error(res.message);
      });
      return;
    }
    this.clientBpCatDiscountRateService.create(body).subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        this.toastService.success('Create successful');
        this.reload.emit();
        this.onClose();
        return;
      }
      this.toastService.error(res.message);
    });
  }

  get taskUnit() {
    return this.mForm.get('taskUnit') as FormControl;
  }

  get task() {
    return this.mForm.get('task') as FormControl;
  }

  get discountRate() {
    return this.mForm.get('discountRate') as FormControl;
  }

  get note() {
    return this.mForm.get('note') as FormControl;
  }

}
