import { Injectable } from '@angular/core';
import { OptionModel } from '@model/base/option.model';

@Injectable()
export class BusinessDataService {
  countries: OptionModel[] = [];
  leadSourceTypes: OptionModel[] = [];
  accountSizes: OptionModel[] = [];
  accountStages: OptionModel[] = [];
  status: OptionModel[] = [];
  currencies: OptionModel[] = [];
  entities: OptionModel[] = [];
  industries: OptionModel[] = [];

  toOptionModels(data: any[]) {
    return (data || []).map((item) => ({
      label: item.text,
      value: item.value,
    }));
  }

  setCountries(data: any) {
    this.countries = this.toOptionModels(data.currencies);
  }

  setLeadSourceTypes(data: any) {
    this.leadSourceTypes = this.toOptionModels(data.leadSourceTypes);
  }

  setAccountSizes(data: any) {
    this.accountSizes = this.toOptionModels(data.accountSizes);
  }
  setAccountStages(data: any) {
    this.accountStages = this.toOptionModels(data.accountStages);
  }
  setStatus(data: any) {
    this.status = this.toOptionModels(data.status);
  }
  setCurrencies(data: any) {
    this.currencies = this.toOptionModels(data.currencies);
  }
  setEntities(data: any) {
    this.entities = this.toOptionModels(data.entities);
  }
  setIndustries(data: any) {
    this.industries = this.toOptionModels(data.industries);
  }
}
