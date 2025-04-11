import { Component, Input, OnChanges, OnInit } from '@angular/core';
import { FormBuilder, FormControl, Validators } from '@angular/forms';
import { OptionModel } from '@model/base/option.model';
import { TaskTypeModel } from '@model/task/task-type.model';
import { ConfirmDialogService } from '@service/confirm-dialog.service';
import { TaskTypeService } from '@service/task-type.service';
import { ToastService } from '@service/toast.service';
import { IFormLayoutComponent } from '../../../../shared/component/iform-layout.component';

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
      index: ['', [Validators.required]],
      code: ['', [Validators.required]],
      name: ['', [Validators.required]],
      unitPerHour: ['', [Validators.required]],
      unitPerTranslationWord: ['', [Validators.required]],
      description: [''],
      qualityCriteria: [[]],
      serviceCriteria: [[]],
      unitId: ['', [Validators.required]],
    });
  }

  onGetDetailSuccess(): void {
    const matchedUnit = this.priceUnitList.find((unit) => unit.label === this.detail!.unit);
    this.mForm.patchValue({
      ...this.detail,
      qualityCriteria: this.detail!.qualityCriteria || [],
      serviceCriteria: this.detail!.serviceCriteria || [],
      unitId: matchedUnit ? matchedUnit.value : null,
    });
  }

  onSave() {
    this.submitted = true;
    if (this.mForm.invalid) {
      return;
    }

    const body = {
      ...this.mForm.value,
      index: Number(this.mForm.value.index),
      unitId: Number(this.mForm.value.unitId),
      unitPerHour: Number(this.mForm.value.unitPerHour),
      unitPerTransactionWord: Number(this.mForm.value.unitPerTransactionWord),
      qualityCriteria: this.mForm.value.qualityCriteria || [],
      serviceCriteria: this.mForm.value.serviceCriteria || [],
    };
    this.item ? this.update(body) : this.create(body);
  }

  get index() {
    return this.mForm.get('index') as FormControl;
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

  get unitId() {
    return this.mForm.get('unitId') as FormControl;
  }

  get unitPerHour() {
    return this.mForm.get('unitPerHour') as FormControl;
  }

  get unitPerTranslationWord() {
    return this.mForm.get('unitPerTranslationWord') as FormControl;
  }

  get qualityCriteria() {
    return this.mForm.get('qualityCriteria') as FormControl;
  }

  get serviceCriteria() {
    return this.mForm.get('serviceCriteria') as FormControl;
  }
}
