import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { WorkflowTemplateModel } from '@model/task/workflow-template.model';

@Component({
  selector: 'app-workflow-template-form',
  templateUrl: './workflow-template-form.component.html',
  styleUrl: './workflow-template-form.component.scss',
})
export class WorkflowTemplateFormComponent {
  @Input() visible = false;
  @Input() item?: WorkflowTemplateModel;
  @Output() visibleChange = new EventEmitter();
  mForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.mForm = fb.group({});
  }

  submitted = false;

  onClose() {
    this.visibleChange.emit(false);
  }

  onSave() {}
}
