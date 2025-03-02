import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ApiResponseModel } from '@model/base/api-response.model';
import { ToastService } from '@service/toast.service';
import { TaskTypeService } from '@service/task-type.service';
import { TaskTypeModel } from '@model/task/task-type.model';
import { OptionModel } from '@model/base/option.model';
import { TagInputModel } from '@model/base/tag-input.model';

@Component({
  selector: 'app-task-type-form',
  templateUrl: './task-type-form.component.html',
  styleUrl: './task-type-form.component.scss'
})

export class TaskTypeFormComponent implements OnInit, OnChanges {
  @Input() visible = false;
  @Input() item?: TaskTypeModel;
  @Output() visibleChange = new EventEmitter<boolean>();
  @Output() onTaskTypeSaved = new EventEmitter<void>();
  mForm: FormGroup;
  submitted = false;
  detail?: TaskTypeModel;
  priceUnitList: OptionModel[] = [];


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

  constructor(
    private fb: FormBuilder,
    private taskTypeService: TaskTypeService,
    private toastService: ToastService
  ) {
    this.mForm = this.fb.group({
      index: ['', [Validators.required]],
      code: ['', [Validators.required]],
      name: ['', [Validators.required]],
      unitPerHour: ['', [Validators.required]],
      unitPerTranslationWord: ['', [Validators.required]],
      description: [''],
      qualityCriteria: [[]],
      serviceCriteria: [[]],
      unitId: ['', [Validators.required]]
    });

  }

  ngOnChanges(changes: SimpleChanges): void {
    const { item } = changes;
    if (item && item.currentValue) {
      this.taskTypeService.get(this.item!.id!).subscribe((res: ApiResponseModel) => {
        if (res.succeeded) {
          this.loadPriceUnit();
          const matchedUnit = this.priceUnitList.find(unit => unit.label === res.data.unit);
          this.mForm.patchValue({
            ...res.data,
            qualityCriteria: this.mForm.value.qualityCriteria?.map((item: TagInputModel) => item.value) || [],
            serviceCriteria: this.mForm.value.serviceCriteria?.map((item: TagInputModel) => item.value) || [],
            unitId: matchedUnit ? matchedUnit.value : null
          });
          return;
        }
        this.toastService.error(res.message);
      });
    }
  }

  ngOnInit() {
    this.loadPriceUnit();
  }

  onClose() {
    this.visibleChange.emit(false);
  }

  onSave() {
    this.submitted = true;
    if (this.mForm.invalid) {
      return;
    }

    const formData = {
      ...this.mForm.value,
      index: Number(this.mForm.value.index),
      unitId: Number(this.mForm.value.unitId),
      unitPerHour: Number(this.mForm.value.unitPerHour),
      unitPerTransactionWord: Number(this.mForm.value.unitPerTransactionWord),
      qualityCriteria: this.mForm.value.qualityCriteria?.map((item: TagInputModel) => item.value) || [],
      serviceCriteria: this.mForm.value.serviceCriteria?.map((item: TagInputModel) => item.value) || []
    };

    const request = this.item
      ? this.taskTypeService.update(this.item.id!, formData)
      : this.taskTypeService.create(formData);

    request.subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        this.visibleChange.emit(false);
        this.onTaskTypeSaved.emit();
        this.toastService.success(this.item ? 'Updated successfully' : 'Created successfully');
      } else {
        this.toastService.error(res.message);
      }
    });
  }

  private loadPriceUnit() {
    this.taskTypeService.getPriceUnitList();
    this.taskTypeService.priceUnitList$.subscribe((res) => {
      if (res) {
        this.priceUnitList = res;
      }
    });
  }
}
