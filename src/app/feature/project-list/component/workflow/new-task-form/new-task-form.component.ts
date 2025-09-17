import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { DialogSize } from '@enum/dialog.enum';
import { ActBtnCancel, ActBtnSave, ActionButtonModel } from '@model/base/action-button.model';
import { ProjectTableModel } from '../../../model/project-table.model';

@Component({
  selector: 'app-new-task-form',
  templateUrl: './new-task-form.component.html',
  styleUrl: './new-task-form.component.scss',
})
export class NewTaskFormComponent {
  @Input() visible = false;
  @Input() item?: ProjectTableModel;
  @Output() visibleChange = new EventEmitter<boolean>();
  @Output() reload = new EventEmitter<void>();
  dialogSize = DialogSize;
  actionList: ActionButtonModel[] = [
    { ...ActBtnSave, label: 'Apply', command: () => this.onSave() },
    { ...ActBtnCancel, command: () => this.onClose() },
  ];
  mForm: FormGroup;
  submitted = false;
  constructor(private fb: FormBuilder) {
    this.mForm = this.fb.group({
      taskType: [null, [Validators.required]],
      prevTask: [null, [Validators.required]],
    });
  }
  onSave() {}
  onClose() {}

  get taskType() {
    return this.mForm.get('taskType') as FormControl;
  }

  get prevTask() {
    return this.mForm.get('prevTask') as FormControl;
  }
}
