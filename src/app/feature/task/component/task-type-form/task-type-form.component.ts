import { Component, EventEmitter, Input, Output, SimpleChanges } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ApiResponseModel } from '@model/base/api-response.model';
import { EntityService } from '@service/entity.service';
import { ToastService } from '@service/toast.service';
import { TaskTypeModel } from '@model/task/task-type.model';

@Component({
  selector: 'app-task-type-form',
  templateUrl: './task-type-form.component.html',
  styleUrl: './task-type-form.component.scss',
})

export class TaskTypeFormComponent {
  @Input() visible = false;
  @Input() item?: TaskTypeModel;
  @Output() visibleChange = new EventEmitter<boolean>();
  mForm: FormGroup;
  submitted = false;
  detail?: TaskTypeModel;
  currencyList: any[] | undefined;

  constructor(private fb: FormBuilder) {
    this.mForm = fb.group({});
  }

  onClose() {
    this.visibleChange.emit(false);
  }

  onSave() {}
}
