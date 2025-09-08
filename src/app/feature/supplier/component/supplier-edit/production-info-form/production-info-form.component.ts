import { Component, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { FormBuilder, FormControl, Validators } from '@angular/forms';
import { OptionModel } from '@model/base/option.model';
import { ConfirmDialogService } from '@service/confirm-dialog.service';
import { ToastService } from '@service/toast.service';
import * as _ from 'lodash';
import { IFormLayoutComponent } from '../../../../../shared/component/iform-layout.component';
import { CommonHelper } from '../../../../../shared/helper/common.helper';
import { ObjectHelper } from '../../../../../shared/helper/object.helper';
import { ProductionInfoTableModel } from '../../../model/production-info-table.model';
import { SupplierDetailModel } from '../../../model/supplier-detail.model';
import { EditDropdownService } from '../../../resolver/edit-dropdown.service';
import { ProductionDropdownService } from '../../../service/production-dropdown.service';
import { SupplierProductionInfoService } from '../../../service/supplier-production-info.service';

@Component({
  selector: 'app-production-info-form',
  templateUrl: './production-info-form.component.html',
  styleUrl: './production-info-form.component.scss',
})
export class ProductionInfoFormComponent extends IFormLayoutComponent<ProductionInfoTableModel> implements OnChanges, OnInit {
  @Input() supplier?: SupplierDetailModel;
  needDetail = true;
  needReload = true;
  override closeAfterCreate = false;
  createdMessage = 'Service & Rate are added!';
  updatedMessage = 'Service & Rate are updated!';
  currency?: OptionModel;

  constructor(
    protected productionInfoService: SupplierProductionInfoService,
    fb: FormBuilder,
    protected override toastService: ToastService,
    protected override confirmService: ConfirmDialogService,
    public dropdown: ProductionDropdownService,
    public editDropdown: EditDropdownService,
  ) {
    super(productionInfoService, fb, toastService, confirmService);
  }

  ngOnInit(): void {
    this.created$.subscribe(() => {
      this.submitted = false;
      this.mForm.reset();
      this.rate.setValue(null);
      this.domainIds.setValue([]);
    });
  }

  override initForm(): void {
    this.mForm = this.fb.group({
      id: [''],
      sourceLanguageId: ['', Validators.required],
      targetLanguageId: ['', Validators.required],
      serviceId: ['', Validators.required],
      priceUnitId: ['', Validators.required],
      currencyId: [{ value: '', disabled: true }, Validators.required],
      rate: [null, Validators.required],
      status: [null, Validators.required],
      domainIds: [[], Validators.required],
    });
  }

  override ngOnChanges(changes: SimpleChanges): void {
    super.ngOnChanges(changes);
    const { supplier } = changes;
    if (supplier && supplier.currentValue) {
      this.status.setValue(this._defaultValue(this.dropdown.statuses));
      this.currency = this.editDropdown.currencies.find((e: any) => e.value === this.supplier?.currencyId);
      if (!this.currency) {
        this.toastService.error('Currency not found!');
        return;
      }
      this.currencyId.setValue(this.currency.label);
    }
  }

  identify(): string | number {
    return this.item.id;
  }

  toModel(data: any): ProductionInfoTableModel {
    return data as ProductionInfoTableModel;
  }

  onGetDetailSuccess(data?: any): void {
    this.mForm.patchValue({
      ...this.detail,
      currencyId: this.currency?.label,
    });
  }

  onSave(): void {
    this.submitted = true;
    if (!this.mForm.valid) {
      return;
    }
    const body = {
      ...this.mForm.value,
      currencyId: this.currency?.value,
      supplierId: this.supplier?.id,
    };
    if (!this.item) {
      this.create(body);
      return;
    }
    this.update(body);
  }

  isChanged(): boolean {
    if (!this.detail && ObjectHelper.isTrulyEmpty(this.mForm.value)) {
      return false;
    }
    return !_.isEqual(this.detail, {
      ...this._getBody(),
      currencyId: this.currency!.value,
    });
  }

  _getBody(): any {
    return {
      ...this.mForm.value,
    };
  }

  private _defaultValue(list: OptionModel[]) {
    if (list?.length > 0) {
      return list[0].value;
    }
    return null;
  }

  get sourceLanguageId() {
    return this.mForm.get('sourceLanguageId') as FormControl;
  }

  get targetLanguageId() {
    return this.mForm.get('targetLanguageId') as FormControl;
  }

  get serviceId() {
    return this.mForm.get('serviceId') as FormControl;
  }

  get priceUnitId() {
    return this.mForm.get('priceUnitId') as FormControl;
  }

  get currencyId() {
    return this.mForm.get('currencyId') as FormControl;
  }

  get rate() {
    return this.mForm.get('rate') as FormControl;
  }

  get status() {
    return this.mForm.get('status') as FormControl;
  }

  get domainIds() {
    return this.mForm.get('domainIds') as FormControl;
  }
}
