import { Component, Input } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-currency-rate-form',
  templateUrl: './currency-rate-form.component.html',
  styleUrl: './currency-rate-form.component.scss',
})
export class CurrencyRateFormComponent {
  @Input() visible = false;
  @Input() item?: any;
  submitted = false;
  mForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.mForm = this.fb.group({
      exchangeList: [],
    });
  }

  onSave() {}

  onClose() {}
}
