import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { WorkflowTemplateModel } from '@model/task/workflow-template.model';
import { DropdownChangeEvent } from 'primeng/dropdown';

@Component({
  selector: 'app-workflow-template-form',
  templateUrl: './workflow-template-form.component.html',
  styleUrl: './workflow-template-form.component.scss',
})
export class WorkflowTemplateFormComponent implements OnChanges {
  @Input() visible = false;
  @Input() item?: WorkflowTemplateModel;
  @Output() visibleChange = new EventEmitter();
  mForm: FormGroup;
  taskTypeList: any[] = [
    {
      label: 'Task Type 1',
      value: 'task_type_1',
      code: 'TRA',
    },
    {
      label: 'Task Type 2',
      value: 'task_type_2',
      code: 'TRB',
    },
  ];

  get index() {
    return this.mForm.get('index') as FormControl;
  }

  get name() {
    return this.mForm.get('name') as FormControl;
  }

  get description() {
    return this.mForm.get('description') as FormControl;
  }

  get flowList() {
    return this.mForm.get('flowList') as FormArray;
  }

  constructor(private fb: FormBuilder) {
    this.mForm = fb.group({
      index: [''],
      name: [''],
      description: [''],
      flowList: fb.array([]),
    });
  }

  submitted = false;

  onClose() {
    this.visibleChange.emit(false);
  }

  onSave() {}

  onAddFlow() {
    this.flowList.push(
      this.fb.group({
        taskType: [''],
        preview: [''],
      }),
    );
  }

  ngOnChanges(changes: SimpleChanges): void {
    const { item } = changes;
    if (item) {
      this.onAddFlow();
    }
  }

  onRemoveFlow(idx: number) {
    this.flowList.removeAt(idx);
  }

  onFlowTypeChange(event: DropdownChangeEvent, idx: number) {
    console.log(event);
    const value = event.value;
    const item = this.taskTypeList.find((t) => t.value === value);
    this.flowList.at(idx).patchValue({
      preview: item?.code + '001',
    });
  }
}
