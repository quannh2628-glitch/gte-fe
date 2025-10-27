import { Injectable } from '@angular/core';
import { OptionModel } from '@model/base/option.model';

@Injectable()
export class TableFilterDataService {
  leadCategories: OptionModel[] = [];
  countries: OptionModel[] = [];
  leadScores: OptionModel[] = [];
  leadSources: OptionModel[] = [];
  companySizes: OptionModel[] = [];
  entities: OptionModel[] = [];
  industries: OptionModel[] = [];
  leadStages: OptionModel[] = [];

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

  setLeadStages(data: any): void {
    this.leadStages = this.toOptionModel(data.leadStages);
  }

  setLeadScores(data: any): void {
    this.leadScores = this.toOptionModel(data.leadScores);
  }

  setIndustries(data: any): void {
    this.industries = this.toOptionModel(data.industries);
  }

  setCountries(data: any): void {
    this.countries = this.toOptionModel(data.countries);
  }

  setLeadSources(data: any): void {
    this.leadSources = this.toOptionModel(data.leadSources);
  }
}
