import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ButtonType } from '@enum/button.type';
import { DialogMode, DialogSize } from '@enum/dialog.enum';
import { ActBtnCancel, ActBtnSave, ActionButtonModel } from '@model/base/action-button.model';
import { ProjectTableModel } from '../../../model/project-table.model';

@Component({
  selector: 'app-new-workflow-form',
  templateUrl: './new-workflow-form.component.html',
  styleUrl: './new-workflow-form.component.scss',
})
export class NewWorkflowFormComponent {
  @Input() visible = false;
  @Input() item?: ProjectTableModel;
  @Output() visibleChange = new EventEmitter<boolean>();
  @Output() reload = new EventEmitter<void>();

  dialogSize = DialogSize;
  dialogMode = DialogMode;
  buttonType = ButtonType;
  actionList: ActionButtonModel[] = [
    { ...ActBtnSave, label: 'Apply', command: () => this.onSave() },
    { ...ActBtnCancel, command: () => this.onClose() },
  ];
  mForm: FormGroup;
  submitted = false;

  constructor(private fb: FormBuilder) {
    this.mForm = this.fb.group({
      workflow: [null, Validators.required],
    });
  }

  onSave() {}
  onClose() {}

  get workflow() {
    return this.mForm.get('workflow') as FormControl;
  }
}
