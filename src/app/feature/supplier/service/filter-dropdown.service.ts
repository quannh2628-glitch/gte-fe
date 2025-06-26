import { Injectable } from '@angular/core';
import { OptionModel } from '@model/base/option.model';

@Injectable()
export class FilterDropdownService {
  languages: OptionModel[] = [];
  availabilities: OptionModel[] = [];
  domains: OptionModel[] = [];
  services: OptionModel[] = [];
  catTools: OptionModel[] = [];
  currencies: OptionModel[] = [];
  vmInCharges: OptionModel[] = [];
  units: OptionModel[] = [];
  statuses: OptionModel[] = [];
  countries: OptionModel[] = [];
  supplierLevels: OptionModel[] = [];

  toOptionModels(data: any[]): OptionModel[] {
    return (data || []).map((item) => ({
      value: item.value,
      label: item.text,
    }));
  }

  setLanguages(data: any) {
    this.languages = this.toOptionModels(data.languages);
  }

  setAvailabilities(data: any) {
    this.availabilities = this.toOptionModels(data.availabilities);
  }

  setDomains(data: any) {
    this.domains = this.toOptionModels(data.domains);
  }

  setServices(data: any) {
    this.services = this.toOptionModels(data.services);
  }

  setCatTools(data: any) {
    this.catTools = this.toOptionModels(data.catTools);
  }

  setCurrencies(data: any) {
    this.currencies = this.toOptionModels(data.currencies);
  }

  setVMInCharges(data: any) {
    this.vmInCharges = this.toOptionModels(data.vmInCharges);
  }

  setUnits(data: any) {
    this.units = this.toOptionModels(data.units);
  }

  setStatuses(data: any) {
    this.statuses = this.toOptionModels(data.statuses);
  }

  setCountries(data: any) {
    this.countries = this.toOptionModels(data.countries);
  }

  setSupplierLevels(data: any) {
    this.supplierLevels = this.toOptionModels(data.supplierLevels);
  }

  setFilter(filterDropdown: any) {
    this.setLanguages(filterDropdown);
    this.setAvailabilities(filterDropdown);
    this.setDomains(filterDropdown);
    this.setServices(filterDropdown);
    this.setCatTools(filterDropdown);
    this.setCurrencies(filterDropdown);
    this.setVMInCharges(filterDropdown);
    this.setUnits(filterDropdown);
    this.setStatuses(filterDropdown);
    this.setCountries(filterDropdown);
    this.setSupplierLevels(filterDropdown);
  }
}
