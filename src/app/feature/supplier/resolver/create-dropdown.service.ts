import { Injectable } from '@angular/core';
import { OptionModel } from '@model/base/option.model';
import { CommonHelper } from '../../../shared/helper/common.helper';

@Injectable()
export class CreateDropdownService {
  vmInCharges: OptionModel[] = [];
  availabilities: OptionModel[] = [];
  statuses: OptionModel[] = [];
  currencies: OptionModel[] = [];
  supplierLevels: OptionModel[] = [];

  toOptionModels(data: any[]): OptionModel[] {
    return (data || []).map((item) => ({
      value: item.value,
      label: item.text,
    }));
  }

  setVMInCharges(data: any) {
    this.vmInCharges = CommonHelper.dropdownToOptionModels(data.vmInCharges);
  }

  setAvailabilities(data: any) {
    this.availabilities = this.toOptionModels(data.availabilities);
  }

  setStatuses(data: any) {
    this.statuses = this.toOptionModels(data.statuses);
  }

  setCurrencies(data: any) {
    this.currencies = this.toOptionModels(data.currencies);
  }

  setSupplierLevels(data: any) {
    this.supplierLevels = this.toOptionModels(data.supplierLevels);
  }

  setFilter(createDropdown: any) {
    this.setVMInCharges(createDropdown);
    this.setAvailabilities(createDropdown);
    this.setStatuses(createDropdown);
    this.setCurrencies(createDropdown);
    this.setSupplierLevels(createDropdown);
  }
}
