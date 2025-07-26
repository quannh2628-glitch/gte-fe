import { Injectable } from '@angular/core';
import { OptionModel } from '@model/base/option.model';
import { CommonHelper } from '../../../shared/helper/common.helper';

@Injectable()
export class CreateDropdownService {
  requestTypes: OptionModel[] = [];
  projectStatus: OptionModel[] = [];
  languages: OptionModel[] = [];
  domains: OptionModel[] = [];
  services: OptionModel[] = [];
  currencies: OptionModel[] = [];
  rateUnits: OptionModel[] = [];
  catTools: OptionModel[] = [];
  timeZones: OptionModel[] = [];

  setRequestTypes(data: any) {
    this.requestTypes = CommonHelper.dropdownToOptionModels(data.requestTypes);
  }

  setProjectStatus(data: any) {
    this.projectStatus = CommonHelper.dropdownToOptionModels(data.projectStatus);
  }

  setLanguages(data: any) {
    this.languages = CommonHelper.dropdownToOptionModels(data.languages);
  }

  setDomains(data: any) {
    this.domains = CommonHelper.dropdownToOptionModels(data.domains);
  }

  setServices(data: any) {
    this.services = CommonHelper.dropdownToOptionModels(data.services);
  }

  setCurrencies(data: any) {
    this.currencies = CommonHelper.dropdownToOptionModels(data.currencies);
  }

  setRateUnits(data: any) {
    this.rateUnits = CommonHelper.dropdownToOptionModels(data.rateUnits);
  }

  setCatTools(data: any) {
    this.catTools = CommonHelper.dropdownToOptionModels(data.catTools);
  }

  setTimeZones(data: any) {
    this.timeZones = CommonHelper.dropdownToOptionModels(data.timeZones);
  }

  setFilter(createDropdown: any) {
    this.setRequestTypes(createDropdown);
    this.setProjectStatus(createDropdown);
    this.setLanguages(createDropdown);
    this.setDomains(createDropdown);
    this.setServices(createDropdown);
    this.setCurrencies(createDropdown);
    this.setRateUnits(createDropdown);
    this.setCatTools(createDropdown);
    this.setTimeZones(createDropdown);
  }
}
