import { Component, Input } from '@angular/core';
import { FormBuilder, FormControl, Validators } from '@angular/forms';
import { ApiResponseModel } from '@model/base/api-response.model';
import { ConfirmDialogService } from '@service/confirm-dialog.service';
import { ToastService } from '@service/toast.service';
import { AutoCompleteCompleteEvent } from 'primeng/autocomplete';
import { IFormLayoutComponent } from '../../../../shared/component/iform-layout.component';
import { SupplierService } from '../../../supplier/service/supplier.service';
import { RequestResultTableModel } from '../../model/request-result.model';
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
  override createdMessage = '';
  override updatedMessage = '';
  selectedQuickItem: any;
  quickSearchList: QuickSearchModel[] = [];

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

  override onGetDetailSuccess(data?: any): void {
    console.log(data);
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
    formData.append('rate', this.rate.value);
    formData.append('rateUnit', this.rateUnit.value);
    formData.append('currencyId', this.currencyId.value);
    formData.append('dailyCapacity', this.dailyCapacity.value);
    formData.append('vmNote', this.vmNote.value);
    if (this.item) {
      return this.update(formData);
    }
    this.create(formData);
  }

  override isChanged(): boolean {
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
