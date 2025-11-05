import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ButtonType } from '@enum/button.type';
import { DialogSize } from '@enum/dialog.enum';
import { ActBtnCancel, ActBtnDelete, ActBtnSave, ActionButtonModel } from '@model/base/action-button.model';
import { ApiResponseModel } from '@model/base/api-response.model';
import { ClientLeadModel } from '@model/pipeline/client-lead.model';
import { DealCardModel } from '@model/pipeline/deal-card.model';
import { DealModel } from '@model/pipeline/deal.model';
import { ConfirmDialogService } from '@service/confirm-dialog.service';
import { PipelineService } from '@service/pipeline.service';
import { ToastService } from '@service/toast.service';
import { AutoCompleteCompleteEvent } from 'primeng/autocomplete';
import { CommonHelper } from '../../../../shared/helper/common.helper';
import { DatetimeHelper } from '../../../../shared/helper/datetime.helper';
import { ObjectHelper } from '../../../../shared/helper/object.helper';
import { PipelineDataService } from '../../service/pipeline-data.service';

@Component({
  selector: 'app-deal-form',
  templateUrl: './deal-form.component.html',
  styleUrl: './deal-form.component.scss',
})
export class DealFormComponent implements OnChanges {
  @Input() visible = false;
  @Input() selectedItem?: DealCardModel;
  @Output() visibleChange = new EventEmitter<boolean>();
  @Output() reload = new EventEmitter<boolean>();
  dialogSize = DialogSize;
  mForm: FormGroup;
  submitted = false;
  detail?: DealModel;
  selectedLeadClient?: ClientLeadModel | string;
  leadClientList: ClientLeadModel[] = [];
  actionList: ActionButtonModel[] = [
    { ...ActBtnSave, command: () => this.onSave() },
    { ...ActBtnCancel, command: () => this.onClose() },
  ];
  showActivity = false;
  pDateFormat = DatetimeHelper.P_DATE_FORMAT;
  buttonType = ButtonType;

  constructor(
    private fb: FormBuilder,
    private pipelineService: PipelineService,
    private toastService: ToastService,
    public pipelineDataService: PipelineDataService,
    private dialogService: ConfirmDialogService,
  ) {
    this.mForm = this.fb.group({
      clientOrLeadId: [{ value: '', disabled: true }],
      clientOrLeadName: [''],
      clientOrLeadCode: [{ value: '', disabled: true }],
      leadScore: [{ value: null, disabled: true }],
      leadScoreStr: [{ value: null, disabled: true }],
      createdDate: [{ value: new Date(), disabled: true }],
      contact: [null, [Validators.required]],
      email: ['', [Validators.required]],
      phone: [''],
      dealName: [''],
      ownerId: [null, [Validators.required]],
      priority: [null, [Validators.required]],
      amount: [0],
      currencyId: [CommonHelper.defaultWithLabel(pipelineDataService.currencies, 'USD'), [Validators.required]],
      type: [null, [Validators.required]],
      closeDate: [new Date(), [Validators.required]],
      lastActivity: ['', [Validators.required]],
      nextStep: [''],
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    const { selectedItem } = changes;
    if (selectedItem && selectedItem.currentValue) {
      this.pipelineService.getDetail(this.selectedItem!.id).subscribe((res: ApiResponseModel) => {
        if (res.succeeded) {
          this.detail = res.data as DealModel;
          this.fillToForm();
          this.actionList = [
            { ...ActBtnSave, command: () => this.onSave() },
            { ...ActBtnDelete, command: () => this.onDelete() },
            { ...ActBtnCancel, command: () => this.onClose() },
          ];
          return;
        }
        this.toastService.responseError(res);
      });
    }
  }

  onSearchLeadClientChange() {
    if (typeof this.selectedLeadClient == 'string') {
      return;
    }
    this.bindDealClientData();
  }

  private fillToForm() {
    this.selectedLeadClient = {
      label: this.detail!.clientOrLeadName,
    } as any;
    this.clientOrLeadId.setValue(this.detail?.clientOrLeadId);
    this.clientOrLeadName.setValue(this.detail?.clientOrLeadName);
    this.clientOrLeadCode.setValue(this.detail?.clientOrLeadCode);
    this.leadScore.setValue(this.detail?.leadScore);
    this.leadScoreStr.setValue(this.detail?.leadScoreStr);
    this.createdDate.setValue(DatetimeHelper.dateStrToDate(this.detail!.createdDate));
    this.contact.setValue(this.detail?.contact);
    this.email.setValue(this.detail?.email);
    this.phone.setValue(this.detail?.phone);
    this.dealName.setValue(this.detail?.dealName);
    this.ownerId.setValue(this.detail?.ownerId);
    this.priority.setValue(this.detail?.priority);
    this.amount.setValue(this.detail?.amount);
    this.currencyId.setValue(this.detail?.currencyId);
    this.type.setValue(this.detail?.type);
    this.closeDate.setValue(DatetimeHelper.dateStrToDate(this.detail!.closeDate));
    this.lastActivity.setValue(this.detail?.lastActivity);
    this.nextStep.setValue(this.detail?.nextStep);
  }

  private bindDealClientData() {
    this.clientOrLeadId.setValue((this.selectedLeadClient! as ClientLeadModel).clientOrLeadId);
    this.clientOrLeadName.setValue((this.selectedLeadClient! as ClientLeadModel).fullName);
    this.clientOrLeadCode.setValue((this.selectedLeadClient! as ClientLeadModel).code);
    this.leadScore.setValue((this.selectedLeadClient! as ClientLeadModel).leadScore);
    this.leadScoreStr.setValue(this._toLeadScoreStr((this.selectedLeadClient! as ClientLeadModel).leadScore));
    this.contact.setValue((this.selectedLeadClient! as ClientLeadModel).contact);
    this.email.setValue((this.selectedLeadClient! as ClientLeadModel).email);
    this.phone.setValue((this.selectedLeadClient! as ClientLeadModel).phone);
  }

  onSearchLeadClient(event: AutoCompleteCompleteEvent) {
    if (!event.query) {
      return;
    }
    this.pipelineService.getClientOrLeadInfo(event.query).subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        this.leadClientList = res.data.map((item: any) => {
          return {
            ...item,
            label: item.fullName,
          };
        }) as ClientLeadModel[];
        return;
      }
      this.toastService.responseError(res);
    });
  }

  onClose() {
    if (this._isChanged()) {
      this.dialogService.confirmUnsave()?.subscribe((confirmed: boolean) => {
        if (confirmed) {
          this.visibleChange.emit(false);
        }
      });
      return;
    }
    this.visibleChange.emit(false);
  }

  private _isChanged() {
    if (!this.selectedItem) {
      return !ObjectHelper.isTrulyEmpty(this.mForm.value);
    }
    if (this.detail?.amount !== this.amount.value) {
      return true;
    }
    if (this.detail?.clientOrLeadCode !== this.clientOrLeadCode.value) {
      return true;
    }
    if (this.detail?.clientOrLeadName !== this.clientOrLeadName.value) {
      return true;
    }
    if (this.detail?.clientOrLeadId !== this.clientOrLeadId.value) {
      return true;
    }
    if (this.detail?.closeDate !== DatetimeHelper.dateToDateStr(this.closeDate.value)) {
      return true;
    }
    if (this.detail.contact !== this.contact.value) {
      return true;
    }
    if (this.detail.currencyId !== this.currencyId.value) {
      return true;
    }
    if (this.detail.dealName !== this.dealName.value) {
      return true;
    }
    if (this.detail.email !== this.email.value) {
      return true;
    }
    if (this.detail.lastActivity !== this.lastActivity.value) {
      return true;
    }
    if (this.detail.leadScore !== this.leadScore.value) {
      return true;
    }
    if (this.detail.nextStep !== this.nextStep.value) {
      return true;
    }
    if (this.detail.ownerId !== this.ownerId.value) {
      return true;
    }
    if (this.detail.phone !== this.phone.value) {
      return true;
    }
    if (this.detail.priority !== this.priority.value) {
      return true;
    }
    if (this.detail.type !== this.type.value) {
      return true;
    }
    return false;
  }

  onSave() {
    this.submitted = true;
    if (this.mForm.invalid) {
      return;
    }
    const body = {
      ...this.mForm.getRawValue(),
      closeDate: DatetimeHelper.dateToDateStr(this.closeDate.value),
    };
    if (this.detail) {
      this.pipelineService.update(this.detail.id, body).subscribe((res: ApiResponseModel) => {
        if (res.succeeded) {
          this.toastService.success('Deal is updated!');
          this.visibleChange.emit(false);
          this.reload.emit();
          return;
        }
        this.toastService.responseError(res);
      });
      return;
    }
    this.pipelineService.create(body).subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        this.toastService.success('Deal is created!');
        this.visibleChange.emit(false);
        this.reload.emit();
        return;
      }
      this.toastService.responseError(res);
    });
  }

  onDelete() {
    this.dialogService.confirmDelete()?.subscribe((confirmed: boolean) => {
      if (confirmed) {
        this.pipelineService.delete(this.selectedItem!.id).subscribe((res: ApiResponseModel) => {
          if (res.succeeded) {
            this.toastService.success('Deal is deleted!');
            this.visibleChange.emit(false);
            this.reload.emit();
            return;
          }
          this.toastService.responseError(res);
        });
      }
    });
  }

  onToggleActivity() {
    this.showActivity = !this.showActivity;
  }

  private _toLeadScoreStr(leadScore: number) {
    if (leadScore < 0) {
      return 'None';
    }
    return leadScore + '';
  }

  get clientOrLeadId() {
    return this.mForm.get('clientOrLeadId') as FormControl;
  }

  get clientOrLeadName() {
    return this.mForm.get('clientOrLeadName') as FormControl;
  }

  get clientOrLeadCode() {
    return this.mForm.get('clientOrLeadCode') as FormControl;
  }

  get leadScore() {
    return this.mForm.get('leadScore') as FormControl;
  }

  get leadScoreStr() {
    return this.mForm.get('leadScoreStr') as FormControl;
  }

  get createdDate() {
    return this.mForm.get('createdDate') as FormControl;
  }

  get contact() {
    return this.mForm.get('contact') as FormControl;
  }

  get email() {
    return this.mForm.get('email') as FormControl;
  }

  get phone() {
    return this.mForm.get('phone') as FormControl;
  }

  get dealName() {
    return this.mForm.get('dealName') as FormControl;
  }

  get ownerId() {
    return this.mForm.get('ownerId') as FormControl;
  }

  get priority() {
    return this.mForm.get('priority') as FormControl;
  }

  get amount() {
    return this.mForm.get('amount') as FormControl;
  }

  get currencyId() {
    return this.mForm.get('currencyId') as FormControl;
  }

  get type() {
    return this.mForm.get('type') as FormControl;
  }

  get closeDate() {
    return this.mForm.get('closeDate') as FormControl;
  }

  get lastActivity() {
    return this.mForm.get('lastActivity') as FormControl;
  }

  get nextStep() {
    return this.mForm.get('nextStep') as FormControl;
  }
}
