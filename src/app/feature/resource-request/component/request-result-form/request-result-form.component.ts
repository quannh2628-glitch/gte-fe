import { Component, Input } from '@angular/core';
import { FormBuilder, FormControl, Validators } from '@angular/forms';
import { ApiResponseModel } from '@model/base/api-response.model';
import { ConfirmDialogService } from '@service/confirm-dialog.service';
import { ToastService } from '@service/toast.service';
import { AutoCompleteCompleteEvent } from 'primeng/autocomplete';
import { IFormLayoutComponent } from '../../../../shared/component/iform-layout.component';
import { CommonHelper } from '../../../../shared/helper/common.helper';
import { DownloadHelper } from '../../../../shared/helper/download.helper';
import { ObjectHelper } from '../../../../shared/helper/object.helper';
import { SupplierService } from '../../../supplier/service/supplier.service';
import { RequestResultItemModel, RequestResultTableModel } from '../../model/request-result.model';
import { QuickSearchModel, ResourceRequestTableModel } from '../../model/resource-request.model';
import { ResultDropdownService } from '../../resolver/result-dropdown.service';
import { RequestResultService } from '../../service/request-result.service';

@Component({
  selector: 'app-request-result-form',
  templateUrl: './request-result-form.component.html',
  styleUrl: './request-result-form.component.scss',
})
export class RequestResultFormComponent extends IFormLayoutComponent<RequestResultTableModel> {
  @Input() resourceRequest?: ResourceRequestTableModel;
  override needDetail = true;
  override needReload = true;
  override createdMessage = 'Result is added!';
  override updatedMessage = 'Result is updated!';
  selectedQuickItem: any;
  quickSearchList: QuickSearchModel[] = [];
  attachmentFile: File | null = null;

  constructor(
    private requestResultService: RequestResultService,
    protected override fb: FormBuilder,
    protected override toastService: ToastService,
    protected override confirmService: ConfirmDialogService,
    private supplierService: SupplierService,
    public dropdown: ResultDropdownService,
  ) {
    super(requestResultService, fb, toastService, confirmService);
  }

  override initForm(): void {
    this.mForm = this.fb.group({
      id: [null],
      resourceRequestId: [null],
      taskType: [null],
      supplierCode: [{ value: null, disabled: true }],
      service: [null, [Validators.required]],
      rate: [null],
      rateUnit: [null],
      currencyId: [null],
      dailyCapacity: [null],
      vmNote: [null],
    });
  }

  override identify(): string | number {
    return this.item?.id || '';
  }

  override toModel(data: any): RequestResultTableModel {
    return data as RequestResultTableModel;
  }

  override onGetDetailSuccess(data?: RequestResultItemModel): void {
    this.detail = data;
    if (data?.attachment) {
      const attachment = data.attachment;
      if (!attachment.id) {
        return;
      }
      this.requestResultService.downloadFile(attachment.id).subscribe((blob: Blob) => {
        this.attachmentFile = new File([blob], attachment.name, { type: blob.type });
      });
    }
    this.taskType.setValue(data?.taskType);
    this.selectedQuickItem = {
      id: data?.supplierId,
      fullName: data?.supplierName,
      code: data?.supplierCode,
    };
    this.id.setValue(data?.id);
    this.supplierCode.setValue(data?.supplierCode);
    this.serviceF.setValue(data?.serviceId);
    this.rate.setValue(data?.rate);
    this.currencyId.setValue(data?.currencyId);
    this.rateUnit.setValue(data?.rateUnit);
    this.dailyCapacity.setValue(data?.dailyCapacity);
    this.vmNote.setValue(data?.vmNote);
  }

  override onSave(): void {
    this.submitted = true;
    if (!this.mForm.valid) {
      return;
    }
    const formData = new FormData();
    formData.append('resourceRequestId', this.resourceRequest!.id);
    formData.append('taskType', this.taskType.value);
    formData.append('supplierId', this.selectedQuickItem.id);
    formData.append('serviceId', this.serviceF.value);
    this.rate.value && formData.append('rate', this.rate.value);
    this.rateUnit.value && formData.append('rateUnit', this.rateUnit.value);
    this.currencyId.value && formData.append('currencyId', this.currencyId.value);
    this.dailyCapacity.value && formData.append('dailyCapacity', this.dailyCapacity.value);
    this.vmNote.value && formData.append('vmNote', this.vmNote.value);
    if (this.attachmentFile) {
      formData.append('attachment', this.attachmentFile);
    }
    if (this.item) {
      return this.update(formData);
    }
    this.create(formData);
  }

  override isChanged(): boolean {
    if (!this.item && !this.attachmentFile && !this.selectedQuickItem && ObjectHelper.isTrulyEmpty({ ...this.mForm.value })) {
      return false;
    }

    if (this.taskType.value !== this.detail?.taskType) {
      return true;
    }
    if (this.serviceF.value !== this.detail?.serviceId) {
      return true;
    }
    if (this.rate.value !== this.detail?.rate) {
      return true;
    }
    if (this.currencyId.value !== this.detail?.currencyId) {
      return true;
    }
    if (this.rateUnit.value !== this.detail?.rateUnit) {
      return true;
    }
    if (this.dailyCapacity.value !== this.detail?.dailyCapacity) {
      return true;
    }
    if (this.vmNote.value !== this.detail?.vmNote) {
      return true;
    }

    if (this.selectedQuickItem && this.selectedQuickItem.id !== this.detail?.supplierId) {
      return true;
    }

    if (this.attachmentFile && this.detail?.attachment) {
      const newFileName = this.attachmentFile.name;
      const oldFileName = this.detail.attachment.name;
      if (newFileName !== oldFileName) {
        return true;
      }
    }
    return false;
  }

  onSetQuickSearchItem(event: any) {
    if (typeof this.selectedQuickItem == 'string') {
      return;
    }
    this.supplierCode.setValue(event.code);
  }

  onSearch(event: AutoCompleteCompleteEvent) {
    this.supplierService.quickSearch(event.query).subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        this.quickSearchList = (res.data || []) as QuickSearchModel[];
        return;
      }
      this.toastService.responseError(res);
    });
  }

  onDownloadFile() {
    if (!this.detail?.attachment) {
      return;
    }
    this.requestResultService.downloadFile(this.detail.attachment.id).subscribe((blob: Blob) => {
      DownloadHelper.downloadFile(blob, this.detail!.attachment.name);
    });
  }

  get id() {
    return this.mForm.get('id') as FormControl;
  }

  get taskType() {
    return this.mForm.get('taskType') as FormControl;
  }

  get supplierCode() {
    return this.mForm.get('supplierCode') as FormControl;
  }

  get serviceF() {
    return this.mForm.get('service') as FormControl;
  }

  get rate() {
    return this.mForm.get('rate') as FormControl;
  }

  get rateUnit() {
    return this.mForm.get('rateUnit') as FormControl;
  }

  get currencyId() {
    return this.mForm.get('currencyId') as FormControl;
  }

  get dailyCapacity() {
    return this.mForm.get('dailyCapacity') as FormControl;
  }

  get vmNote() {
    return this.mForm.get('vmNote') as FormControl;
  }
}
