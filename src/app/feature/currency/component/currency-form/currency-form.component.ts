import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ApiResponseModel } from '@model/base/api-response.model';
import { CurrencyService } from '@service/currency.service';

@Component({
  selector: 'app-currency-form',
  templateUrl: './currency-form.component.html',
  styleUrl: './currency-form.component.scss',
})
export class CurrencyFormComponent {
  @Input() visible = false;
  @Output() visibleChange = new EventEmitter();
  mForm: FormGroup;
  submitted = false;

  get name() {
    return this.mForm.get('name') as FormControl;
  }

  constructor(
    private fb: FormBuilder,
    private currencyService: CurrencyService,
  ) {
    this.mForm = this.fb.group({
      name: ['', [Validators.required]],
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
    this.currencyService.create(this.mForm.value).subscribe((res: ApiResponseModel) => {
      console.log(res);
    });
  }
}
