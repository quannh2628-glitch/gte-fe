import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { ApiResponseModel } from '@model/base/api-response.model';
import { WorkflowTemplateModel } from '@model/task/workflow-template.model';
import { TaskTypeService } from '@service/task-type.service';
import { ToastService } from '@service/toast.service';
import { WorkflowTemplateService } from '@service/workflow-template.service';
import { DropdownChangeEvent } from 'primeng/dropdown';

@Component({
  selector: 'app-workflow-template-form',
  templateUrl: './workflow-template-form.component.html',
  styleUrl: './workflow-template-form.component.scss',
})
export class WorkflowTemplateFormComponent implements OnChanges, OnInit {
  @Input() visible = false;
  @Input() item?: WorkflowTemplateModel;
  @Output() visibleChange = new EventEmitter();
  @Output() reload = new EventEmitter();
  mForm: FormGroup;
  taskTypeList: any[] = [];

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

  constructor(
    private fb: FormBuilder,
    private taskTypeService: TaskTypeService,
    private workflowTemplateService: WorkflowTemplateService,
    private toastService: ToastService,
  ) {
    this.mForm = fb.group({
      index: [0],
      name: [''],
      description: [''],
      flowList: fb.array([]),
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    const { item } = changes;
    if (item && item.currentValue) {
      this.workflowTemplateService.get(this.item!.id).subscribe((res: ApiResponseModel) => {
        if (res.succeeded) {
          this.mForm.reset();
          this.mForm.patchValue({
            ...res.data,
          });
          const flows = res.data.flows || [];
          if (flows.length === 0) {
            this.onAddFlow();
            return;
          }
          this.flowList.clear();
          flows.forEach((i: any, idx: number) => {
            this.flowList.push(
              this.fb.group({
                id: [i.id],
                index: [i.indx],
                codeIndex: [i.codeIndex],
                code: [{ value: i.code, disabled: true }],
                taskTypeId: [i.taskTypeId],
              }),
            );
          });
        }
      });
    } else {
      this.onAddFlow();
    }
  }

  ngOnInit(): void {
    this.taskTypeService.all().subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        this.taskTypeList = (res.data || []).map((i: any) => ({
          label: i.name,
          value: i.id,
          code: i.code,
        }));
      }
    });
  }

  submitted = false;

  onClose() {
    this.visibleChange.emit(false);
  }

  onSave() {
    this.submitted = true;
    if (this.mForm.invalid) {
      return;
    }

    const flows = this.flowList.getRawValue().map((i: any) => ({
      ...i,
      indx: i.index,
    }));
    const body = {
      ...this.mForm.value,
      flows,
    };

    if (!this.item) {
      this.workflowTemplateService.create(body).subscribe((res: ApiResponseModel) => {
        if (res.succeeded) {
          this.toastService.success('Create workflow template successfully');
          this.visibleChange.emit(false);
          this.reload.emit();
          return;
        }
        this.toastService.error('Create workflow template failed');
      });
      return;
    }
    this.workflowTemplateService.update(this.item.id, body).subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        this.toastService.success('Update workflow template successfully');
        this.visibleChange.emit(false);
        this.reload.emit();
        return;
      }
      this.toastService.error('Update workflow template failed');
    });
  }

  onAddFlow() {
    this.flowList.push(
      this.fb.group({
        id: [null],
        index: [this.flowList.value.length],
        codeIndex: [''],
        code: [{ value: '', disabled: true }],
        taskTypeId: [''],
      }),
    );
  }

  onRemoveFlow(idx: number) {
    this.flowList.removeAt(idx);
  }

  onFlowTypeChange(event: DropdownChangeEvent, idx: number) {
    const value = event.value;
    const item = this.taskTypeList.find((t) => t.value === value);
    this.flowList.at(idx).patchValue({
      code: item.code,
      taskTypeId: item.value,
    });
    const flowValueList = this.flowList.value;
    const sameList = flowValueList.filter((t: any) => t.taskTypeId === value);
    const sameIndexList = sameList.map((i: any) => i.index);
    sameIndexList.forEach((i: number, codeIdx: number) => {
      const gi = this.flowList.at(i);
      gi.patchValue({
        code: item.code + `0${idx < 10 ? '0' + (codeIdx + 1) : codeIdx + 1}`,
        codeIndex: codeIdx + 1,
      });
    });
  }
}
