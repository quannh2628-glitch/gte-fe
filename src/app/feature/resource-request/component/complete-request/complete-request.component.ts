import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { DialogSize } from '@enum/dialog.enum';
import { ActBtnCancel, ActBtnSave } from '@model/base/action-button.model';
import { ApiResponseModel } from '@model/base/api-response.model';
import { ToastService } from '@service/toast.service';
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
  avarage = 0;
  detail?: CompleteRequestModel;
  actionList = [
    { ...ActBtnSave, label: 'Complete & Close', command: () => this.onSave() },
    { ...ActBtnCancel, command: () => this.onClose() },
  ];

  constructor(
    private fb: FormBuilder,
    private resourceRequestService: ResourceRequestService,
    private toastService: ToastService,
  ) {
    this.mForm = this.fb.group({
      communication: ['', [Validators.required]],
      deadlineCompliance: ['', [Validators.required]],
      deliverablesQuality: ['', [Validators.required]],
      feedback: [''],
    });
    (this.mForm.get('communication') as FormControl).valueChanges.subscribe((value) => {
      this.communicationRate = value;
      this.calcAvarage();
    });
    (this.mForm.get('deadlineCompliance') as FormControl).valueChanges.subscribe((value) => {
      this.deadlineComplianceRate = value;
      this.calcAvarage();
    });
    (this.mForm.get('deliverablesQuality') as FormControl).valueChanges.subscribe((value) => {
      this.deliverablesQualityRate = value;
      this.calcAvarage();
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
        this.communication.setValue(res.data.communicationRate);
        this.deadlineCompliance.setValue(res.data.deadlineComplianceRate);
        this.deliverablesQuality.setValue(res.data.deliverablesQualityRate);
        this.feedback.setValue(res.data.feedback);
        return;
      }
      this.toastService.responseError(res);
    });
  }

  calcAvarage() {
    this.avarage = (this.communicationRate + this.deadlineComplianceRate + this.deliverablesQualityRate) / 3;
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
      communicationRate: this.communication.value,
      deadlineComplianceRate: this.deadlineCompliance.value,
      deliverablesQualityRate: this.deliverablesQuality.value,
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

  get communication() {
    return this.mForm.get('communication') as FormControl;
  }

  get deadlineCompliance() {
    return this.mForm.get('deadlineCompliance') as FormControl;
  }

  get deliverablesQuality() {
    return this.mForm.get('deliverablesQuality') as FormControl;
  }

  get feedback() {
    return this.mForm.get('feedback') as FormControl;
  }
}
