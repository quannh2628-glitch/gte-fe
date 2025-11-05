import { ChangeDetectorRef, Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ButtonType } from '@enum/button.type';
import { DialogSize } from '@enum/dialog.enum';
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
  @Input() editable = false;
  @Output() visibleChange = new EventEmitter<boolean>();
  @Output() reload = new EventEmitter<void>();
  dialogSize = DialogSize;
  mForm: FormGroup;
  submitted = false;
  overallPoint = 0;
  detail?: CompleteRequestModel;
  buttonType = ButtonType;

  constructor(
    private fb: FormBuilder,
    private resourceRequestService: ResourceRequestService,
    private toastService: ToastService,
    private cdr: ChangeDetectorRef,
  ) {
    this.mForm = this.fb.group({
      feedback: ['', [Validators.required]],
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
        this.overallPoint = res.data?.overallPoint || 0;
        this.feedback.setValue(res.data?.feedback || '');
        return;
      }
      this.toastService.responseError(res);
    });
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
      overallPoint: this.overallPoint,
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
}
