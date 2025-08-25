import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { DialogMode, DialogSize } from '@enum/dialog.enum';
import { ActBtnCancel, ActBtnSave, ActionButtonModel } from '@model/base/action-button.model';
import { ResourceRequestTableModel } from '../../../resource-request/model/resource-request.model';

@Component({
  selector: 'app-multiple-duplicate-form',
  templateUrl: './multiple-duplicate-form.component.html',
  styleUrl: './multiple-duplicate-form.component.scss',
})
export class MultipleDuplicateFormComponent {
  @Input() visible = false;
  @Input() item?: ResourceRequestTableModel;

  @Output() visibleChange = new EventEmitter<boolean>();
  @Output() setNum = new EventEmitter<number>();
  dialogSize = DialogSize;
  dialogMode = DialogMode;
  mForm: FormGroup;
  submitted = false;
  actionList: ActionButtonModel[] = [
    { ...ActBtnSave, label: 'OK', command: () => this.onSave() },
    { ...ActBtnCancel, command: () => this.onClose() },
  ];

  constructor(private fb: FormBuilder) {
    this.mForm = this.fb.group({
      num: [0, [Validators.required]],
    });
  }
  onSave() {
    this.setNum.emit(this.num.value);
    this.visibleChange.emit(false);
  }
  onClose() {
    this.setNum.emit(0);
    this.visibleChange.emit(false);
  }

  get num() {
    return this.mForm.get('num') as FormControl;
  }
}
