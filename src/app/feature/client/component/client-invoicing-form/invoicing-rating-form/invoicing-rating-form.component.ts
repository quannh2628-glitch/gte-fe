import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { BusinessPortalSystemModel } from '@model/client/business-portal-system.model';

@Component({
  selector: 'app-invoicing-rating-form',
  templateUrl: './invoicing-rating-form.component.html',
  styleUrl: './invoicing-rating-form.component.scss',
})
export class InvoicingRatingFormComponent {
  @Input() visible = false;
  @Input() item?: BusinessPortalSystemModel;
  @Output() visibleChange = new EventEmitter<boolean>();
  @Output() reload = new EventEmitter();
  mForm: FormGroup;
  constructor(private fb: FormBuilder) {
    this.mForm = fb.group({});
  }

  onClose() {
    this.visibleChange.emit(false);
  }

  onSave() {

  }
}
