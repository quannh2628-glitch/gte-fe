import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { DialogSize } from '@enum/dialog.enum';
import { ActBtnCancel, ActBtnSave, ActionButtonModel } from '@model/base/action-button.model';
import { ApiResponseModel } from '@model/base/api-response.model';
import { ConfirmDialogService } from '@service/confirm-dialog.service';
import { StaffService } from '@service/staff.service';
import { ToastService } from '@service/toast.service';
import { ResourceRequestTableModel } from '../../model/resource-request.model';
import { RequestResultService } from '../../service/request-result.service';

@Component({
  selector: 'app-assign-request',
  templateUrl: './assign-request.component.html',
  styleUrl: './assign-request.component.scss',
})
export class AssignRequestComponent implements OnInit {
  @Input() visible = false;
  @Input() item?: ResourceRequestTableModel;

  @Output() visibleChange = new EventEmitter<boolean>();
  @Output() reload = new EventEmitter<void>();
  dialogSize = DialogSize;
  actionList: ActionButtonModel[] = [
    { ...ActBtnSave, label: 'OK', command: () => this.onSave() },
    { ...ActBtnCancel, command: () => this.onClose() },
  ];
  activeVMList: any[] = [];
  mForm: FormGroup;
  submitted = false;

  constructor(
    private resourceRequestService: RequestResultService,
    private staffService: StaffService,
    private toastService: ToastService,
    private confirmService: ConfirmDialogService,
    private fb: FormBuilder,
  ) {
    this.mForm = this.fb.group({
      personInChargeId: ['', Validators.required],
    });
  }

  ngOnInit(): void {
    this.staffService.getActiveVM().subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        this.activeVMList = (res.data || []).map((i: any) => ({
          label: i.name,
          value: i.id,
        }));
        return;
      }
      this.toastService.responseError(res);
    });
  }

  onClose() {
    if (this.personInChargeId.value) {
      this.confirmService.confirmUnsave().subscribe((confirmed: boolean) => {
        if (confirmed) {
          this.visibleChange.emit(false);
        }
      });
      return;
    }
    this.visibleChange.emit(false);
  }

  onSave() {
    this.submitted = true;
    if (this.mForm.invalid) {
      return;
    }
    const body = {
      ...this.mForm.value,
    };
    this.resourceRequestService.assignRequest(this.item?.id, body).subscribe((res: any) => {
      if (res.succeeded) {
        this.toastService.success('Resource Request is assigned to VM Staff!');
        this.reload.emit();
        this.visibleChange.emit(false);
        return;
      }
      this.toastService.responseError(res);
    });
  }

  get personInChargeId() {
    return this.mForm.get('personInChargeId') as FormControl;
  }
}
