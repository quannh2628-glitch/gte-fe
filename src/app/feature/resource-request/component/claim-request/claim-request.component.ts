import { Component, EventEmitter, Input, Output } from '@angular/core';
import { DialogSize } from '@enum/dialog.enum';
import { ActBtnCancel, ActBtnSave, ActionButtonModel } from '@model/base/action-button.model';
import { ApiResponseModel } from '@model/base/api-response.model';
import { ToastService } from '@service/toast.service';
import { ResourceRequestTableModel } from '../../model/resource-request.model';
import { ResourceRequestService } from '../../service/resource-request.service';

@Component({
  selector: 'app-claim-request',
  templateUrl: './claim-request.component.html',
  styleUrl: './claim-request.component.scss',
})
export class ClaimRequestComponent {
  @Input() visible = false;
  @Input() item?: ResourceRequestTableModel;

  @Output() visibleChange = new EventEmitter<boolean>();
  @Output() reload = new EventEmitter<void>();
  dialogSize = DialogSize;
  actionList: ActionButtonModel[] = [
    { ...ActBtnSave, label: 'OK', command: () => this.onSave() },
    { ...ActBtnCancel, command: () => this.onClose() },
  ];
  constructor(
    private resourceRequestService: ResourceRequestService,
    private toastService: ToastService,
  ) {}

  onClose() {
    this.visibleChange.emit(false);
  }

  onSave() {
    this.resourceRequestService.claim(this.item!.id).subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        this.toastService.success('Resource Request is claimed and processed!');
        this.visibleChange.emit(false);
        this.reload.emit();
        return;
      }
      this.toastService.responseError(res);
    });
  }
}
