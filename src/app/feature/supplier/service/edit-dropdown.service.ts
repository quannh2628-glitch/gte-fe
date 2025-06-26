import { Injectable } from '@angular/core';
import { OptionModel } from '@model/base/option.model';

@Injectable()
export class EditDropdownService {
  genders: OptionModel[] = [];
  locations: OptionModel[] = [];
  nationalities: OptionModel[] = [];
  languages: OptionModel[] = [];
  availabilities: OptionModel[] = [];
  vmInCharges: OptionModel[] = [];
  instantMessengerTypes: OptionModel[] = [];
  paymentTerms: OptionModel[] = [];
  statuses: OptionModel[] = [];
  currencies: OptionModel[] = [];
  catTools: OptionModel[] = [];
  supplierLevels: OptionModel[] = [];

  toOptionModels(data: any[]): OptionModel[] {
    return (data || []).map((item) => ({
      value: item.value,
      label: item.text,
    }));
  }

  setGenders(data: any) {
    this.genders = this.toOptionModels(data.genders);
  }

  setLocations(data: any) {
    this.locations = this.toOptionModels(data.locations);
  }

  setNationalities(data: any) {
    this.nationalities = this.toOptionModels(data.nationalities);
  }

  setLanguages(data: any) {
    this.languages = this.toOptionModels(data.languagues);
  }

  setAvailabilities(data: any) {
    this.availabilities = this.toOptionModels(data.availabilities);
  }

  setVmInCharges(data: any) {
    this.vmInCharges = this.toOptionModels(data.vmInCharges);
  }

  setInstantMessengerTypes(data: any) {
    this.instantMessengerTypes = this.toOptionModels(data.instantMessengerTypes);
  }

  setPaymentTerms(data: any) {
    this.paymentTerms = this.toOptionModels(data.paymentTerms);
  }

  setStatuses(data: any) {
    this.statuses = this.toOptionModels(data.statuses);
  }

  setCurrencies(data: any) {
    this.currencies = this.toOptionModels(data.currencies);
  }

  setCatTools(data: any) {
    this.catTools = this.toOptionModels(data.catTools);
  }

  setSupplierLevels(data: any) {
    this.supplierLevels = this.toOptionModels(data.supplierLevels);
  }

  setFilter(editDropdown: any) {
    this.setGenders(editDropdown);
    this.setLocations(editDropdown);
    this.setNationalities(editDropdown);
    this.setLanguages(editDropdown);
    this.setAvailabilities(editDropdown);
    this.setVmInCharges(editDropdown);
    this.setInstantMessengerTypes(editDropdown);
    this.setPaymentTerms(editDropdown);
    this.setStatuses(editDropdown);
    this.setCurrencies(editDropdown);
    this.setCatTools(editDropdown);
    this.setSupplierLevels(editDropdown);
  }
}
