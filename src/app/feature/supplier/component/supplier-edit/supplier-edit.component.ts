import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormArray, FormBuilder, FormGroup } from '@angular/forms';
import { ButtonType } from '@enum/button.type';
import { DialogSize } from '@enum/dialog.size';
import { ActBtnCancel, ActBtnSave } from '@model/base/action-button.model';

@Component({
  selector: 'app-supplier-edit',
  templateUrl: './supplier-edit.component.html',
  styleUrl: './supplier-edit.component.scss',
})
export class SupplierEditComponent {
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
      messenger: this.fb.array([]),
    });
    (this.mForm.get('messenger') as FormArray).push(
      this.fb.group({
        instant: [''],
        detail: [''],
      }),
    );
  }

  onClose() {
    this.visibleChange.emit(false);
  }

  onSave() {
    this.visibleChange.emit(false);
  }

  get messenger() {
    return this.mForm.get('messenger') as FormArray;
  }

  protected readonly buttonType = ButtonType;

  onAddMessenger(idx: number) {
    this.messenger.insert(
      idx,
      this.fb.group({
        instant: [''],
        detail: [''],
      }),
    );
  }

  onRemoveMessenger(idx: number) {
    this.messenger.removeAt(idx);
  }
}
