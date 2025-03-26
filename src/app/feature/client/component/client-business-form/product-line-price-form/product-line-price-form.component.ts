import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { BusinessCatDiscountRateModel } from '@model/client/business-cat-discount-rate.model';
import { SharedModule } from '../../../../../shared/shared.module';

@Component({
  selector: 'app-product-line-price-form',
  templateUrl: './product-line-price-form.component.html',
  styleUrl: './product-line-price-form.component.scss',
})
export class ProductLinePriceFormComponent {
  @Input() visible = false;
  @Input() item?: BusinessCatDiscountRateModel;
  @Output() visibleChange = new EventEmitter<boolean>();
  @Output() reload = new EventEmitter();
  mForm: FormGroup;
  constructor(private fb: FormBuilder) {
    this.mForm = fb.group({
      name: ['', [Validators.required]],
      url: ['', [Validators.required]],
      username: ['', [Validators.required]],
      password: ['', [Validators.required]],
      note: [''],
    });
  }

  onClose() {
    this.visibleChange.emit(false);
  }

  onSave() {}
}
