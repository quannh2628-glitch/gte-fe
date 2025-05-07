import { Injectable } from '@angular/core';
import { OptionModel } from '@model/base/option.model';

@Injectable()
export class LeadTrackingDataService {
  companySizes: OptionModel[] = [];
  entities: OptionModel[] = [];
  leadCategories: OptionModel[] = [];
  leadSourceTypes: OptionModel[] = [];
  leadStages: OptionModel[] = [];
  leadScores: OptionModel[] = [];
  industries: OptionModel[] = [];
  countries: OptionModel[] = [];
  saleAMs: OptionModel[] = [];
  leadSourcesMKT: OptionModel[] = [];
  leadSourcesSale: OptionModel[] = [];
  sales: OptionModel[] = [];
  currencies: OptionModel[] = [];

  toOptionModel(data: any[]): OptionModel[] {
    return (data || []).map((item) => ({
      value: item.value,
      label: item.text,
    }));
  }

  staffToOptionModel(data: any[]): OptionModel[] {
    return (data || []).map((item) => ({
      value: item.id,
      label: item.name,
    }));
  }

  setCompanySizes(data: any): void {
    this.companySizes = this.toOptionModel(data.companySizes);
  }

  setEntities(data: any): void {
    this.entities = this.toOptionModel(data.entities);
  }

  setLeadCategories(data: any): void {
    this.leadCategories = this.toOptionModel(data.leadCategories);
  }

  setLeadSourceTypes(data: any): void {
    this.leadSourceTypes = this.toOptionModel(data.leadSourceTypes);
  }

  setLeadStages(data: any): void {
    this.leadStages = this.toOptionModel(data.leadStages);
  }

  setLeadScores(data: any): void {
    this.leadScores = this.toOptionModel(data.leadScores);
  }

  setIndustries(data: any): void {
    this.industries = this.toOptionModel(
      data.industries.map((item: any) => ({
        ...item,
        value: item.value + '',
      })),
    );
  }

  setCountries(data: any): void {
    this.countries = this.toOptionModel(data.countries);
  }

  setSaleAMs(data: any): void {
    this.saleAMs = this.staffToOptionModel(data);
  }

  setLeadSourcesMKT(data: any): void {
    this.leadSourcesMKT = this.toOptionModel(data.leadSourcesMKT);
  }

  setLeadSourcesSale(data: any): void {
    this.leadSourcesSale = this.toOptionModel(data.leadSourcesSale);
  }

  setSales(data: any): void {
    this.sales = this.staffToOptionModel(data);
  }

  setCurrencies(data: any): void {
    this.currencies = this.toOptionModel(data.currencies);
  }
}
