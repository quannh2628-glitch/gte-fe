import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { DialogSize } from '@enum/dialog.size';
import { ApiResponseModel } from '@model/base/api-response.model';
import { ClientTableModel } from '@model/client/client.model';
import { InvoicingLegalInfoModel, InvoicingLegalInfoTableModel } from '@model/client/invoicing-legal-info.model';
import { ClientIpLegalInfoService } from '@service/client/client-ip-legal-info.service';
import { ToastService } from '@service/toast.service';
import { CheckboxChangeEvent } from 'primeng/checkbox';
import { DatetimeHelper } from '../../../../../shared/helper/datetime.helper';

@Component({
  selector: 'app-legal-info-form',
  templateUrl: './legal-info-form.component.html',
  styleUrl: './legal-info-form.component.scss',
})
export class LegalInfoFormComponent implements OnChanges {
  @Input() visible = false;
  @Input() client?: ClientTableModel;
  @Input() item?: InvoicingLegalInfoTableModel;

  @Output() visibleChange = new EventEmitter<boolean>();
  @Output() reload = new EventEmitter();

  detail?: InvoicingLegalInfoModel;
  mForm: FormGroup;
  submitted = false;
  dateInMonthOptions = DatetimeHelper.dateInMonthOptions();
  dialogSize = DialogSize;

  constructor(
    private fb: FormBuilder,
    private clientIpLegalInfoService: ClientIpLegalInfoService,
    private toastService: ToastService,
  ) {
    this.mForm = fb.group({
      legalName: ['', [Validators.required]],
      clientAddress: ['', [Validators.required]],
      taxNumber: ['', [Validators.required]],
      contactName: ['', [Validators.required]],
      invoicingEmail: ['', [Validators.required]],
      cutOffDateType: [null, [Validators.required]],
      cutOffDate: [0],
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    const { item } = changes;
    if (!item || !item.currentValue) {
      return;
    }
    this.clientIpLegalInfoService.getById(this.item!.id).subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        this.detail = res.data as InvoicingLegalInfoModel;
        this.processData();
      }
    });
  }

  private processData() {
    this.legalName.setValue(this.detail?.legalName);
    this.clientAddress.setValue(this.detail?.clientAddress);
    this.taxNumber.setValue(this.detail?.taxNumber);
    this.contactName.setValue(this.detail?.contactName);
    this.invoicingEmail.setValue(this.detail?.invoicingEmail);
    this.cutOffDateType.setValue([this.detail?.cutOffDateType]);
    this.cutOffDate.setValue(this.detail?.cutOffDate);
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
      clientId: this.client!.id,
      ...this.mForm.value,
      cutOffDateType: this.cutOffDateType.value[0],
    };
    if (!this.item) {
      this.clientIpLegalInfoService.create(body).subscribe((res: ApiResponseModel) => {
        if (res.succeeded) {
          this.toastService.success('Record is created');
          this.onClose();
          this.reload.emit();
          return;
        }
        this.toastService.responseError(res);
      });
      return;
    }
    this.clientIpLegalInfoService.update(this.item.id, body).subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        this.toastService.success('Record is updated');
        this.onClose();
        this.reload.emit();
        return;
      }
      this.toastService.responseError(res);
    });
  }

  onCheckboxChange(event: CheckboxChangeEvent) {
    if (event.checked?.length !== 0) {
      this.cutOffDateType.setValue([event.checked[event.checked.length - 1]]);
    }
  }

  get legalName() {
    return this.mForm.get('legalName') as FormControl;
  }

  get clientAddress() {
    return this.mForm.get('clientAddress') as FormControl;
  }

  get taxNumber() {
    return this.mForm.get('taxNumber') as FormControl;
  }

  get contactName() {
    return this.mForm.get('contactName') as FormControl;
  }

  get invoicingEmail() {
    return this.mForm.get('invoicingEmail') as FormControl;
  }

  get cutOffDateType() {
    return this.mForm.get('cutOffDateType') as FormControl;
  }

  get cutOffDate() {
    return this.mForm.get('cutOffDate') as FormControl;
  }
}
