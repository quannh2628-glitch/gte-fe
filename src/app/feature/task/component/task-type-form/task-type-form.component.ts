import { Component, Input, OnChanges, OnInit } from '@angular/core';
import { FormBuilder, FormControl, Validators } from '@angular/forms';
import { OptionModel } from '@model/base/option.model';
import { TaskTypeModel } from '@model/task/task-type.model';
import { ConfirmDialogService } from '@service/confirm-dialog.service';
import { TaskTypeService } from '@service/task-type.service';
import { ToastService } from '@service/toast.service';
import * as _ from 'lodash';
import { IFormLayoutComponent } from '../../../../shared/component/iform-layout.component';
import { ObjectHelper } from '../../../../shared/helper/object.helper';

@Component({
  selector: 'app-task-type-form',
  templateUrl: './task-type-form.component.html',
  styleUrl: './task-type-form.component.scss',
})
export class TaskTypeFormComponent extends IFormLayoutComponent<TaskTypeModel> implements OnInit, OnChanges {
  @Input() priceUnitList: OptionModel[] = [];
  needDetail = true;
  needReload = true;
  createdMessage = 'Task Type/Service is created!';
  updatedMessage = 'Task Type/Service is updated!';

  identify(): string | number {
    return this.item?.id;
  }

  toModel(data: any): TaskTypeModel {
    return data as TaskTypeModel;
  }

  constructor(
    private taskTypeService: TaskTypeService,
    fb: FormBuilder,
    toastService: ToastService,
    confirmService: ConfirmDialogService,
  ) {
    super(taskTypeService, fb, toastService, confirmService);
  }

  ngOnInit() {}

  initForm(): void {
    this.mForm = this.fb.group({
      id: [''],
      code: ['', [Validators.required]],
      name: ['', [Validators.required]],
      description: [''],
      qualityCriteria: [[]],
      serviceCriteria: [[]],
    });
  }

  onGetDetailSuccess(): void {
    this.mForm.patchValue({
      ..._.cloneDeep(this.detail),
    });
  }

  onSave() {
    this.submitted = true;
    if (this.mForm.invalid) {
      return;
    }

    const body = {
      ...this.mForm.value,
      qualityCriteria: this.mForm.value.qualityCriteria || [],
      serviceCriteria: this.mForm.value.serviceCriteria || [],
    };
    this.item ? this.update(body) : this.create(body);
  }

  _getBody() {
    return {
      ...this.mForm.value,
      qualityCriteria: this.mForm.value.qualityCriteria || [],
      serviceCriteria: this.mForm.value.serviceCriteria || [],
    };
  }

  override isChanged(): boolean {
    if (!this.detail && ObjectHelper.isTrulyEmpty(this._getBody())) {
      return false;
    }
    return !_.isEqual(this.detail, this._getBody());
  }

  get name() {
    return this.mForm.get('name') as FormControl;
  }

  get code() {
    return this.mForm.get('code') as FormControl;
  }

  get description() {
    return this.mForm.get('description') as FormControl;
  }

  get qualityCriteria() {
    return this.mForm.get('qualityCriteria') as FormControl;
  }

  get serviceCriteria() {
    return this.mForm.get('serviceCriteria') as FormControl;
  }
}
