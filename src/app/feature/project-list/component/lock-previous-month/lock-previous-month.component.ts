import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { DialogMode, DialogSize } from '@enum/dialog.enum';
import { ActBtnCancel, ActBtnLock, ActionButtonModel } from '@model/base/action-button.model';
import { ApiResponseModel } from '@model/base/api-response.model';
import { ToastService } from '@service/toast.service';
import { DatetimeHelper } from '../../../../shared/helper/datetime.helper';
import { ResourceRequestTableModel } from '../../../resource-request/model/resource-request.model';
import { ProjectService } from '../../service/project.service';

@Component({
  selector: 'app-lock-previous-month',
  templateUrl: './lock-previous-month.component.html',
  styleUrl: './lock-previous-month.component.scss',
})
export class LockPreviousMonthComponent {
  @Input() visible = false;
  @Input() item?: ResourceRequestTableModel;

  @Output() visibleChange = new EventEmitter<boolean>();
  @Output() reload = new EventEmitter<number>();
  dialogSize = DialogSize;
  dialogMode = DialogMode;
  mForm: FormGroup;
  submitted = false;
  actionList: ActionButtonModel[] = [
    { ...ActBtnLock, command: () => this.onLock() },
    { ...ActBtnCancel, command: () => this.onClose() },
  ];
  pDateFormat = DatetimeHelper.P_MONTH_FORMAT;
  constructor(
    private fb: FormBuilder,
    private projectService: ProjectService,
    private toastService: ToastService,
  ) {
    this.mForm = this.fb.group({
      month: [DatetimeHelper.addMonths(new Date(), -1), [Validators.required]],
    });
  }

  onLock() {
    this.submitted = true;
    if (!this.mForm.valid) {
      return;
    }
    const body = {
      month: DatetimeHelper.monthToMonthStr(this.month.value),
    };
    this.projectService.lockPreviousMonth(body).subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        this.toastService.success(`Project(s) is/are locked!.`);
        this.reload.emit();
        this.visibleChange.emit(false);
      }
    });
  }
  onClose() {
    this.visibleChange.emit(false);
  }

  get month() {
    return this.mForm.get('month') as FormControl;
  }
}
