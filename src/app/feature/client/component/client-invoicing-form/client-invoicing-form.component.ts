import { Component, ElementRef, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ButtonType } from '@enum/button.type';
import { FormType } from '@enum/layout.type';
import { PermissionEnum, RoleEnum } from '@enum/permission.enum';
import { ApiResponseModel } from '@model/base/api-response.model';
import { UserModel } from '@model/base/user.model';
import { ClientInvoicingModel } from '@model/client/client-invoicing.model';
import { ClientModel, ClientTableModel } from '@model/client/client.model';
import { ClientService } from '@service/client.service';
import { ConfirmDialogService } from '@service/confirm-dialog.service';
import { ToastService } from '@service/toast.service';
import { CKEditorConfig } from '../../../../shared/constant/constant';
import { CommonHelper } from '../../../../shared/helper/common.helper';
import { AppState } from '../../../../shared/state/app.state';
import { InvoicingDataService } from '../../service/invoicing-data.service';

@Component({
  selector: 'app-client-invoicing-form',
  templateUrl: './client-invoicing-form.component.html',
  styleUrl: './client-invoicing-form.component.scss',
  providers: [InvoicingDataService],
})
export class ClientInvoicingFormComponent implements OnChanges, OnInit {
  @Input() visible = false;
  @Input() item!: ClientTableModel;
  @Input() leadId?: string;
  @Input() formType = FormType.Create;
  @Input() generalDetail?: ClientModel;
  @Output() reload = new EventEmitter();
  @Output() visibleChange = new EventEmitter();
  mForm: FormGroup;
  submitted = false;
  showRatingForm = false;
  showRatingHistory = false;
  showHistory = false;
  buttonType = ButtonType;
  detail?: ClientInvoicingModel;
  selectedField = -1;
  canEdit = false;
  ckEditorConfig: any = { ...CKEditorConfig };
  user?: UserModel;

  constructor(
    private fb: FormBuilder,
    private elRef: ElementRef,
    private clientService: ClientService,
    private toastService: ToastService,
    public invoicingDataService: InvoicingDataService,
    public confirmService: ConfirmDialogService,
    private appState: AppState,
  ) {
    this.user = this.appState.profile()!;
    this.mForm = this.fb.group({
      paymentProcedure: ['', [Validators.required]],
      paymentTerm: ['', [Validators.required]],
      dayType: [''],
      paymentMethodId: ['', [Validators.required]],
      note: [''],
    });
    this._checkPermission();
  }

  ngOnChanges(changes: SimpleChanges) {
    const { item } = changes;
    if (item && item.currentValue) {
      this.clientService.getClientIP(this.item.id).subscribe((res: ApiResponseModel) => {
        if (res.succeeded) {
          this.detail = res.data as ClientInvoicingModel;
          this.processData();
        }
      });
    }
  }

  ngOnInit() {
    this.clientService.getClientIPDropdownItems().subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        this;
        this.invoicingDataService.setCutoffDateTypes(res.data);
        this.invoicingDataService.setPaymentTermDayTypes(res.data);
        this.invoicingDataService.setPaymentMethods(res.data);
        return;
      }
      this.toastService.responseError(res);
    });
  }

  processData() {
    this.paymentProcedure.setValue(this.detail?.paymentProcedure || '');
    this.paymentTerm.setValue(this.detail?.paymentTerm || '');
    this.dayType.setValue(this.detail?.dayType || '');
    this.paymentMethodId.setValue(this.detail?.paymentMethodId || '');
    this.note.setValue(this.detail?.note || '');
  }

  onAddRating() {
    this.showRatingForm = true;
  }

  onShowRatingHistory() {
    this.showRatingHistory = true;
  }

  onShowHistory() {
    this.showHistory = true;
  }

  onClose() {
    if (this._isChanged()) {
      this.confirmService.confirmUnsave()?.subscribe((confirmed: boolean) => {
        if (confirmed) {
          this.visibleChange.emit(false);
          this.reload.emit();
        }
      });
      return;
    }
    this.visibleChange.emit(false);
    this.reload.emit();
  }

  _isChanged() {
    if ((this.detail?.paymentProcedure || '') !== this.paymentProcedure.value) {
      return true;
    }
    if ((this.detail?.paymentTerm || '') !== this.paymentTerm.value) {
      return true;
    }
    if ((this.detail?.dayType || '') !== this.dayType.value) {
      return true;
    }
    if ((this.detail?.paymentMethodId || '') !== this.paymentMethodId.value) {
      return true;
    }
    if ((this.detail?.note || '') !== this.note.value) {
      return true;
    }
    return false;
  }

  onSave() {
    this.submitted = true;
    if (this.mForm.invalid) {
      return;
    }
    this.clientService
      .saveClientIP({
        clientId: this.item.id,
        ...this.mForm.value,
      })
      .subscribe((res: ApiResponseModel) => {
        if (res.succeeded) {
          this.toastService.success('Client invoicing is updated!');
          this.reload.emit();
          this.detail = res.data as ClientInvoicingModel;
          return;
        }
        this.toastService.responseError(res);
      });
  }

  get paymentProcedure() {
    return this.mForm.get('paymentProcedure') as FormControl;
  }

  get paymentTerm() {
    return this.mForm.get('paymentTerm') as FormControl;
  }

  get dayType() {
    return this.mForm.get('dayType') as FormControl;
  }

  get paymentMethodId() {
    return this.mForm.get('paymentMethodId') as FormControl;
  }

  get note() {
    return this.mForm.get('note') as FormControl;
  }

  onScrollToField(number: number) {
    this.selectedField = number;
    if (!this.elRef) {
      return;
    }
    const elRef = this.elRef.nativeElement;
    const content = elRef.querySelector('.content');
    if (!content) {
      return;
    }
    const field = elRef.querySelector(`.field-${number}`);
    if (!field) {
      return;
    }
    content.scrollTo({
      top: field.offsetTop - 64 - 72,
      behavior: 'smooth',
    });
  }

  onSavedRating(event: number) {
    this.detail!.creditRating = event;
  }

  private _checkPermission() {
    let canEdit = CommonHelper.hasPermission([PermissionEnum.CRM_CLI_EDT_IP]);
    const roles = this.user!.roles || [];
    if (!roles.includes(RoleEnum.ACC) && !roles.includes(RoleEnum.BOM) && !roles.includes(RoleEnum.ADMIN)) {
      canEdit = false;
    } else {
      canEdit = true;
    }
    this.canEdit = canEdit;
    if (!canEdit) {
      this.canEdit = false;
      this.mForm.disable();
      this.ckEditorConfig = {
        ...CKEditorConfig,
        readOnly: true,
      };
    }
  }
}
