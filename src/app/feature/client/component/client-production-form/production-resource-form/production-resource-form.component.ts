import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { DialogSize } from '@enum/dialog.enum';
import { BusinessPortalSystemModel } from '@model/client/business-portal-system.model';

@Component({
  selector: 'app-production-resource-form',
  templateUrl: './production-resource-form.component.html',
  styleUrl: './production-resource-form.component.scss',
})
export class ProductionResourceFormComponent {
  @Input() visible = false;
  @Input() item?: BusinessPortalSystemModel;
  @Output() visibleChange = new EventEmitter<boolean>();
  @Output() reload = new EventEmitter();
  mForm: FormGroup;
  dialogSize = DialogSize;
  constructor(private fb: FormBuilder) {
    this.mForm = this.fb.group({});
  }

  onClose() {
    this.visibleChange.emit(false);
  }

  onSave() {}
}
