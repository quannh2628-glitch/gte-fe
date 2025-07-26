import { Injectable } from '@angular/core';
import { OptionModel } from '@model/base/option.model';
import { CommonHelper } from '../../../shared/helper/common.helper';

@Injectable()
export class FilterDropdownService {
  statuses: OptionModel[] = [];
  vms: OptionModel[] = [];
  requestors: OptionModel[] = [];
  languages: OptionModel[] = [];
  services: OptionModel[] = [];
  requestTypes: OptionModel[] = [];

  setStatuses(data: any) {
    this.statuses = CommonHelper.dropdownToOptionModels(data.statuses);
  }

  setVMs(data: any) {
    this.vms = CommonHelper.dropdownToOptionModels(data.vMs);
  }

  setRequestors(data: any) {
    this.requestors = CommonHelper.dropdownToOptionModels(data.requestors);
  }

  setLanguages(data: any) {
    this.languages = CommonHelper.dropdownToOptionModels(data.languagues);
  }

  setServices(data: any) {
    this.services = CommonHelper.dropdownToOptionModels(data.services);
  }

  setRequestTypes(data: any) {
    this.requestTypes = CommonHelper.dropdownToOptionModels(data.requestTypes);
  }

  setFilter(createDropdown: any) {
    this.setStatuses(createDropdown);
    this.setVMs(createDropdown);
    this.setRequestors(createDropdown);
    this.setLanguages(createDropdown);
    this.setServices(createDropdown);
    this.setRequestTypes(createDropdown);
  }
}
