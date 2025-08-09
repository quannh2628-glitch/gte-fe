import { ChangeDetectorRef, Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { DialogSize } from '@enum/dialog.enum';
import { ActBtnCancel, ActBtnSave } from '@model/base/action-button.model';
import { ApiResponseModel } from '@model/base/api-response.model';
import { ToastService } from '@service/toast.service';
import { conditionalRequiredValidator } from '../../../../shared/validator/conditional-required.validator';
import { CompleteRequestModel } from '../../model/request-result.model';
import { ResourceRequestTableModel } from '../../model/resource-request.model';
import { ResourceRequestService } from '../../service/resource-request.service';

@Component({
  selector: 'app-complete-request',
  templateUrl: './complete-request.component.html',
  styleUrl: './complete-request.component.scss',
})
export class CompleteRequestComponent implements OnChanges {
  @Input() visible = false;
  @Input() item?: ResourceRequestTableModel;

  @Output() visibleChange = new EventEmitter<boolean>();
  @Output() reload = new EventEmitter<void>();
  dialogSize = DialogSize;
  mForm: FormGroup;
  submitted = false;
  communicationRate = 0;
  deadlineComplianceRate = 0;
  deliverablesQualityRate = 0;
  average = 0;
  detail?: CompleteRequestModel;
  actionList = [
    { ...ActBtnSave, label: 'Complete & Close', command: () => this.onSave() },
    { ...ActBtnCancel, command: () => this.onClose() },
  ];

  constructor(
    private fb: FormBuilder,
    private resourceRequestService: ResourceRequestService,
    private toastService: ToastService,
    private cdr: ChangeDetectorRef,
  ) {
    this.mForm = this.fb.group({
      feedback: ['', [conditionalRequiredValidator(() => this.average < 4)]],
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    const { item } = changes;
    if (!item || !item.currentValue) {
      return;
    }
    this.resourceRequestService.getCompleteRequest(this.item!.id).subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        this.detail = res.data;
        this.communicationRate = res.data.communicationRate;
        this.deadlineComplianceRate = res.data.deadlineComplianceRate;
        this.deliverablesQualityRate = res.data.deliverablesQualityRate;
        this.calcAverage();
        this.feedback.setValue(res.data.feedback);
        return;
      }
      this.toastService.responseError(res);
    });
  }

  calcAverage() {
    this.average = (this.communicationRate + this.deadlineComplianceRate + this.deliverablesQualityRate) / 3;
    this.feedback?.updateValueAndValidity();
  }

  onClose() {
    this.visibleChange.emit(false);
  }

  onSave() {
    this.submitted = true;
    if (this.mForm.invalid) {
      return;
    }
    const body = {
      resourceRequestId: this.item!.id,
      feedback: this.feedback.value,
      communicationRate: this.communicationRate,
      deadlineComplianceRate: this.deadlineComplianceRate,
      deliverablesQualityRate: this.deliverablesQualityRate,
    };
    this.resourceRequestService.completeRequest(body).subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        this.toastService.success('Resource Request is completed!');
        this.reload.emit();
        this.onClose();
        return;
      }
      this.toastService.responseError(res);
    });
  }

  get feedback() {
    return this.mForm.get('feedback') as FormControl;
  }

  onRatingInput(value: number, model: string) {
    if (!value) {
      this._setRateValue(0, model);
    }
    if (value > 5) {
      this._setRateValue(5, model);
    } else if (value < 0) {
      this._setRateValue(0, model);
    } else {
      const rounded = Math.round(value * 2) / 2;
      const decimal = rounded % 1;
      let nearest = rounded;
      if (decimal !== 0 && decimal !== 0.5) {
        nearest = Math.round(value * 2) / 2;
      }
      this._setRateValue(nearest, model);
    }
    this.calcAverage();
  }

  private _setRateValue(rate: number, model: string) {
    switch (model) {
      case 'communication':
        this.communicationRate = 0;
        break;
      case 'deadlineCompliance':
        this.deadlineComplianceRate = 0;
        break;
      case 'deliverablesQuality':
        this.deliverablesQualityRate = 0;
        break;
    }
    this.cdr.detectChanges();
    switch (model) {
      case 'communication':
        this.communicationRate = rate;
        break;
      case 'deadlineCompliance':
        this.deadlineComplianceRate = rate;
        break;
      case 'deliverablesQuality':
        this.deliverablesQualityRate = rate;
        break;
    }
  }
}
