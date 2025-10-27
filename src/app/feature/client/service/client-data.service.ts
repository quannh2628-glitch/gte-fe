import { Injectable } from '@angular/core';
import { OptionModel } from '@model/base/option.model';

@Injectable()
export class ClientDataService {
  accountSizes: OptionModel[] = [];
  accountStages: OptionModel[] = [];
  countries: OptionModel[] = [];
  currencies: OptionModel[] = [];
  entities: OptionModel[] = [];
  industries: OptionModel[] = [];
  leadSourceTypes: OptionModel[] = [];
  status: OptionModel[] = [];
  clientFacings: OptionModel[] = [];
  saleAMs: OptionModel[] = [];
  saleAMNAs: OptionModel[] = [];
  pms: OptionModel[] = [];

  toOptionModel(data: any[]): OptionModel[] {
    return (data || []).map((item) => ({
      value: item.value,
      label: item.text,
    }));
  }

  staffToOptionModel(data: any[]): OptionModel[] {
    return (data || []).map((item) => ({
      value: item.id,
      label: (item.name || '').trim() ? item.name : 'N/A',
    }));
  }

  setAccountSizes(data: any): void {
    this.accountSizes = this.toOptionModel(data.accountSizes);
  }

  setAccountStages(data: any): void {
    this.accountStages = this.toOptionModel(data.accountStages);
  }

  setCountries(data: any): void {
    this.countries = this.toOptionModel(data.countries);
  }

  setCurrencies(data: any): void {
    this.currencies = this.toOptionModel(data.currencies);
  }

  setEntities(data: any): void {
    this.entities = this.toOptionModel(data.entities);
  }

  setIndustries(data: any): void {
    this.industries = this.toOptionModel(data.industries);
  }

  setLeadSourceTypes(data: any): void {
    this.leadSourceTypes = this.toOptionModel(data.leadSourceTypes);
  }

  setStatus(data: any): void {
    this.status = this.toOptionModel(data.status);
  }

  setClientFacings(data: any): void {
    this.clientFacings = this.staffToOptionModel(data.clientFacings);
  }

  setSaleAMs(data: any): void {
    this.saleAMs = this.staffToOptionModel(data.saleAMs);
  }

  setSaleAMNAs(data: any): void {
    this.saleAMNAs = this.staffToOptionModel(data.saleAMNAs);
  }

  setPMs(data: any): void {
    this.pms = this.staffToOptionModel(data.pms);
  }
}
