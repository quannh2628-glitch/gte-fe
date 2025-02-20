import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ApiResponseModel } from '@model/base/api-response.model';
import { CurrencyModel } from '@model/currency/currency.model';
import { CurrencyService } from '@service/currency.service';
import { ToastService } from '@service/toast.service';

@Component({
  selector: 'app-currency-form',
  templateUrl: './currency-form.component.html',
  styleUrl: './currency-form.component.scss',
})
export class CurrencyFormComponent implements OnChanges {
  @Input() visible = false;
  @Input() item?: CurrencyModel;
  @Output() reload = new EventEmitter();
  @Output() visibleChange = new EventEmitter();
  mForm: FormGroup;
  submitted = false;

  get name() {
    return this.mForm.get('name') as FormControl;
  }

  constructor(
    private fb: FormBuilder,
    private currencyService: CurrencyService,
    private toastService: ToastService,
  ) {
    this.mForm = this.fb.group({
      name: ['', [Validators.required]],
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    const { item } = changes;
    if (item && item.currentValue) {
      console.log(this.item);
      this.mForm.patchValue(this.item!);
    }
  }

  onSave() {
    this.submitted = true;
    if (this.mForm.invalid) {
      return;
    }
    if (this.item) {
      this.currencyService.update(this.item.id, this.mForm.value).subscribe((res: ApiResponseModel) => {
        if (res.succeeded) {
          this.visibleChange.emit(false);
          this.reload.emit();
          this.toastService.success('Update currency successfully');
          return;
        }
        this.toastService.error(res.message);
      });
      return;
    }
    this.currencyService.create(this.mForm.value).subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        this.visibleChange.emit(false);
        this.reload.emit();
        this.toastService.success('Create currency successfully');
        return;
      }
      this.toastService.error(res.message);
    });
  }

  onClose() {
    this.visibleChange.emit(false);
  }
}
