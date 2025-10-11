import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { ButtonType } from '@enum/button.type';
import { DialogMode, DialogSize } from '@enum/dialog.enum';
import { ActBtnCancel, ActBtnSave, ActionButtonModel } from '@model/base/action-button.model';
import { ApiResponseModel } from '@model/base/api-response.model';
import { ToastService } from '@service/toast.service';
import { FuzyModeModel } from '../../../model/fuzy-mode.model';
import { WorkflowService } from '../../../service/workflow.service';

@Component({
  selector: 'app-fuzy-mode',
  templateUrl: './fuzy-mode.component.html',
  styleUrl: './fuzy-mode.component.scss',
})
export class FuzyModeComponent implements OnInit {
  @Input() serviceId!: string;
  @Input() workflowId!: string;
  @Input() visible = false;
  @Input() item?: String;
  @Input() current: FuzyModeModel[] = [];
  @Output() visibleChange = new EventEmitter();
  @Output() s = new EventEmitter();
  @Output() savedFuzyMode = new EventEmitter();
  dialogSize = DialogSize;
  dialogMode = DialogMode;
  fuzyModeList: FuzyModeModel[] = [];
  totalQuantity: number | null = null;
  totalWWC: number | null = null;
  actionList: ActionButtonModel[] = [
    { ...ActBtnSave, command: () => this.onSave() },
    { ...ActBtnCancel, command: () => this.onClose() },
  ];
  constructor(
    private workflowService: WorkflowService,
    private toastService: ToastService,
  ) {}
  ngOnInit(): void {
    this.workflowService.fuzyMode(this.serviceId, this.workflowId).subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        this.fuzyModeList = res.data as FuzyModeModel[];
        this.fuzyModeList.forEach((item) => {
          item.quantity = this.current.find((i) => i.fuzzyModeId === item.fuzzyModeId)?.quantity || 0;
          item.wwc = item.quantity * item.rate;
        });
        this.calcTotal();
        return;
      }
      this.toastService.responseError(res);
    });
  }

  onClose() {
    // this.savedFuzyMode.emit([]);
    this.visibleChange.emit(false);
  }

  onSave() {
    this.savedFuzyMode.emit(this.fuzyModeList);
    this.visibleChange.emit(false);
  }

  onQuantityChange(item: FuzyModeModel) {
    item.wwc = item.quantity * item.rate;
    this.calcTotal();
  }

  calcTotal() {
    this.totalQuantity = this.fuzyModeList.reduce((total, item) => total + item.quantity, 0);
    this.totalWWC = this.fuzyModeList.reduce((total, item) => total + item.wwc, 0);
  }
}
