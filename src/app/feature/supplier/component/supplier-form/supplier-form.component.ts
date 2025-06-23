import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { DialogSize } from '@enum/dialog.size';
import { ActBtnCancel, ActBtnSave } from '@model/base/action-button.model';

@Component({
  selector: 'app-supplier-form',
  templateUrl: './supplier-form.component.html',
  styleUrl: './supplier-form.component.scss',
})
export class SupplierFormComponent {
  @Input() visible = false;
  @Input() item?: any;
  @Output() visibleChange = new EventEmitter();
  @Output() reload = new EventEmitter();
  @Output() changed = new EventEmitter();

  dialogSize = DialogSize;
  mForm!: FormGroup;
  submitted = false;
  actionList = [
    { ...ActBtnSave, command: () => this.onSave() },
    { ...ActBtnCancel, command: () => this.onClose() },
  ];

  constructor(private fb: FormBuilder) {
    this.mForm = this.fb.group({
      supplierName: ['', Validators.required],
      shortName: ['', Validators.required],
      id: [{ value: '', disabled: true }],
      obDate: [new Date(), Validators.required],
      vmInCharge: ['', Validators.required],
      availability: ['', Validators.required],
      cooperationStatus: ['', Validators.required],
      currency: ['', Validators.required],
      primaryEmail: ['', Validators.required],
      level: ['', Validators.required],
    });
  }

  onClose() {
    this.visibleChange.emit(false);
  }

  onSave() {
    this.visibleChange.emit(false);
  }
}
