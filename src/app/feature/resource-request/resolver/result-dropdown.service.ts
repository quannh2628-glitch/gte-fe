import { Injectable } from '@angular/core';
import { OptionModel } from '@model/base/option.model';
import { CommonHelper } from '../../../shared/helper/common.helper';

@Injectable()
export class ResultDropdownService {
  taskTypes: OptionModel[] = [];
  services: OptionModel[] = [];
  currencies: OptionModel[] = [];
  units: OptionModel[] = [];

  setTaskTypes(data: any) {
    this.taskTypes = CommonHelper.dropdownToOptionModels(data.taskTypes);
  }

  setServices(data: any) {
    this.services = CommonHelper.dropdownToOptionModels(data.services);
  }

  setCurrencies(data: any) {
    this.currencies = CommonHelper.dropdownToOptionModels(data.currencies);
  }

  setUnits(data: any) {
    this.units = CommonHelper.dropdownToOptionModels(data.units);
  }

  setFilter(dropdown: any) {
    this.setTaskTypes(dropdown);
    this.setServices(dropdown);
    this.setCurrencies(dropdown);
    this.setUnits(dropdown);
  }
}
