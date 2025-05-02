import { Injectable } from '@angular/core';
import { OptionModel } from '@model/base/option.model';

@Injectable()
export class PipelineDataService {
  dealOwners: OptionModel[] = [];
  currencies: OptionModel[] = [];
  priorities: OptionModel[] = [];
  dealStages: OptionModel[] = [];

  toOptionModel(data: any[]): OptionModel[] {
    return (data || []).map((item) => ({
      value: item.value,
      label: item.text,
    }));
  }

  setDealOwners(data: any) {
    this.dealOwners = this.toOptionModel(data.dealOwners);
  }

  setCurrencies(data: any) {
    this.currencies = this.toOptionModel(data.currencies);
  }

  setPriorities(data: any) {
    this.priorities = this.toOptionModel(data.priorities);
  }

  setDealStages(data: any) {
    this.dealStages = this.toOptionModel(data.dealStages);
  }
}
