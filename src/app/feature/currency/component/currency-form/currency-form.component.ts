import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-currency-form',
  templateUrl: './currency-form.component.html',
  styleUrl: './currency-form.component.scss',
})
export class CurrencyFormComponent {
  @Input() visible = false;
  @Output() visibleChange = new EventEmitter();
  mFrom: FormGroup;
  submitted = false;
  get name() {
    return this.mFrom.get('name') as FormControl;
  }

  constructor(fb: FormBuilder) {
    this.mFrom = fb.group({
      name: ['', [Validators.required]],
    });
  }

  onClose() {
    this.visibleChange.emit(false);
  }

  onSave() {}
}
