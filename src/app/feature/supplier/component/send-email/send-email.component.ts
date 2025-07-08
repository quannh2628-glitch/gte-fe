import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { DialogMode, DialogSize } from '@enum/dialog.enum';
import { ActBtnCancel, ActBtnSave } from '@model/base/action-button.model';
import { SupplierTableModel } from '../../model/supplier-table.model';

@Component({
  selector: 'app-send-email',
  templateUrl: './send-email.component.html',
  styleUrl: './send-email.component.scss',
})
export class SendEmailComponent {
  @Input() visible = false;
  @Input() item?: SupplierTableModel;
  @Output() visibleChange = new EventEmitter();
  @Output() reload = new EventEmitter();
  @Output() changed = new EventEmitter();
  dialogSize = DialogSize;
  dialogMode = DialogMode;
  actionList = [
    { ...ActBtnSave, command: () => this.onSave() },
    { ...ActBtnCancel, command: () => this.onClose() },
  ];
  mForm!: FormGroup;
  submitted = false;
  senderList = [];

  constructor(private fb: FormBuilder) {
    this.mForm = this.fb.group({
      sender: ['', [Validators.required]],
      to: [[]],
      cc: [[]],
      bcc: [[]],
      subject: ['', [Validators.required]],
      content: ['', [Validators.required]],
      attachments: [[]],
    });
  }

  onSave() {}

  onClose() {
    this.visibleChange.emit(false);
  }

  get sender() {
    return this.mForm.get('sender') as FormControl;
  }

  get to() {
    return this.mForm.get('to') as FormControl;
  }

  get cc() {
    return this.mForm.get('cc') as FormControl;
  }

  get bcc() {
    return this.mForm.get('bcc') as FormControl;
  }

  get subject() {
    return this.mForm.get('subject') as FormControl;
  }

  get content() {
    return this.mForm.get('content') as FormControl;
  }

  get attachments() {
    return this.mForm.get('attachments') as FormControl;
  }
}
