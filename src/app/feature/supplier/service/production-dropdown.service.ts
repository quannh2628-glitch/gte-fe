import { Injectable } from '@angular/core';
import { OptionModel } from '@model/base/option.model';

@Injectable()
export class ProductionDropdownService {
  sourceLanguages: OptionModel[] = [];
  targetLanguages: OptionModel[] = [];
  services: OptionModel[] = [];
  domains: OptionModel[] = [];
  units: OptionModel[] = [];
  statuses: OptionModel[] = [];

  toOptionModels(data: any[]): OptionModel[] {
    return (data || []).map((item) => ({
      value: item.value,
      label: item.text,
    }));
  }

  setSourceLanguages(data: any) {
    this.sourceLanguages = this.toOptionModels(data.sourceLanguages);
  }

  setTargetLanguages(data: any) {
    this.targetLanguages = this.toOptionModels(data.sourceLanguages);
  }

  setServices(data: any) {
    this.services = this.toOptionModels(data.services);
  }

  setDomains(data: any) {
    this.domains = this.toOptionModels(data.domains);
  }

  setUnits(data: any) {
    this.units = this.toOptionModels(data.units);
  }

  setStatuses(data: any) {
    this.statuses = this.toOptionModels(data.statuses);
  }

  setDropdown(data: any) {
    this.setSourceLanguages(data);
    this.setTargetLanguages(data);
    this.setServices(data);
    this.setDomains(data);
    this.setUnits(data);
    this.setStatuses(data);
  }
}
