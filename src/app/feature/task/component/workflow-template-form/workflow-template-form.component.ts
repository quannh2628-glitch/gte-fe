import { Component, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { FormArray, FormBuilder, FormControl, Validators } from '@angular/forms';
import { ApiResponseModel } from '@model/base/api-response.model';
import { WorkflowTemplateModel } from '@model/task/workflow-template.model';
import { ConfirmDialogService } from '@service/confirm-dialog.service';
import { TaskTypeService } from '@service/task-type.service';
import { ToastService } from '@service/toast.service';
import { WorkflowTemplateService } from '@service/workflow-template.service';
import * as _ from 'lodash';
import { DropdownChangeEvent } from 'primeng/dropdown';
import { IFormLayoutComponent } from '../../../../shared/component/iform-layout.component';
import { ObjectHelper } from '../../../../shared/helper/object.helper';

@Component({
  selector: 'app-workflow-template-form',
  templateUrl: './workflow-template-form.component.html',
  styleUrl: './workflow-template-form.component.scss',
})
export class WorkflowTemplateFormComponent extends IFormLayoutComponent<WorkflowTemplateModel> implements OnChanges, OnInit {
  createdMessage = 'Workflow Template is created!';
  updatedMessage = 'Workflow Template is updated!';
  needDetail = true;
  needReload = true;

  taskTypeList: any[] = [];

  identify(): string | number {
    return this.item.id;
  }

  onGetDetailSuccess(): void {
    this.mForm.reset();
    this.mForm.patchValue({
      ...this.detail,
    });
    const flows = this.detail!.flows || [];
    if (flows.length === 0) {
      this.onAddFlow();
      return;
    }
    this.flowList.clear();
    flows.forEach((i: any, idx: number) => {
      this.flowList.push(
        this.fb.group({
          id: [i.id],
          indx: [i.indx],
          codeIndx: [i.codeIndx],
          code: [{ value: i.code, disabled: true }],
          taskTypeId: [i.taskTypeId, Validators.required],
        }),
      );
    });
  }

  toModel(data: any): WorkflowTemplateModel {
    return data as WorkflowTemplateModel;
  }

  constructor(
    private taskTypeService: TaskTypeService,
    private workflowTemplateService: WorkflowTemplateService,
    fb: FormBuilder,
    toastService: ToastService,
    confirmService: ConfirmDialogService,
  ) {
    super(workflowTemplateService, fb, toastService, confirmService);
  }

  initForm(): void {
    this.mForm = this.fb.group({
      id: [''],
      index: [0, [Validators.required]],
      name: ['', [Validators.required]],
      description: [''],
      flowList: this.fb.array([]),
    });
  }

  override ngOnChanges(changes: SimpleChanges): void {
    super.ngOnChanges(changes);
    const { item } = changes;
    if (!item || !item.currentValue) {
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

  override isChanged(): boolean {
    if (!this.detail && ObjectHelper.isTrulyEmpty(this._getBody())) {
      return false;
    }
    return !_.isEqual(this.detail, this._getBody());
  }

  onSave() {
    this.submitted = true;
    let isValid = true;
    if (this.mForm.invalid) {
      isValid = false;
    }
    if (this.flowList.invalid) {
      isValid = false;
    }
    if (!isValid) {
      return;
    }

    const body = this._getBody();
    this.item ? this.update(body) : this.create(body);
  }

  _getBody() {
    const flows = this.flowList.getRawValue().map((i: any) => ({
      ...i,
    }));
    const { flowList, ...formData } = this.mForm.value;
    return {
      ...formData,
      flows,
    };
  }

  onAddFlow() {
    this.flowList.push(
      this.fb.group({
        id: [null],
        indx: [this.flowList.value.length],
        codeIndx: [''],
        code: [{ value: '', disabled: true }],
        taskTypeId: ['', [Validators.required]],
      }),
    );
  }

  onRemoveFlow(idx: number) {
    this.flowList.removeAt(idx);
    this.generateFlowCode();
  }

  onFlowTypeChange(event: DropdownChangeEvent, idx: number) {
    const value = event.value;
    const item = this.taskTypeList.find((t) => t.value === value);
    this.flowList.at(idx).patchValue({
      taskTypeId: item.value,
    });
    this.generateFlowCode();
  }

  private generateFlowCode() {
    const flowValueList = this.flowList.value;
    flowValueList.forEach((i: any, idx: number) => {
      i.idx = idx;
    });
    const mapByTaskTypeId = new Map<string, any>();
    flowValueList.forEach((item: any) => {
      if (!mapByTaskTypeId.has(item.taskTypeId)) {
        mapByTaskTypeId.set(item.taskTypeId, []);
      }
      mapByTaskTypeId.get(item.taskTypeId).push(item);
    });
    for (const [key, value] of mapByTaskTypeId) {
      value.forEach((item: any, idx: number) => {
        const gi = this.flowList.at(item.idx);
        const taskType = this.taskTypeList.find((t) => t.value === key);
        gi.patchValue({
          code: taskType.code + `0${idx < 10 ? '0' + (idx + 1) : idx + 1}`,
          codeIndx: idx + 1,
        });
      });
    }
  }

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
}
