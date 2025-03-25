import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { BusinessCatDiscountRateModel } from '@model/client/business-cat-discount-rate.model';
import { BusinessPortalSystemModel } from '@model/client/business-portal-system.model';
import { SharedModule } from '../../../../../shared/shared.module';

@Component({
  selector: 'app-cat-discount-rate',
  templateUrl: './cat-discount-rate.component.html',
  styleUrl: './cat-discount-rate.component.scss',
})
export class CatDiscountRateComponent {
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
