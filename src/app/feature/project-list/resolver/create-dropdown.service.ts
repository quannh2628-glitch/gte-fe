import { Injectable } from '@angular/core';
import { OptionModel } from '@model/base/option.model';
import { CommonHelper } from '../../../shared/helper/common.helper';

@Injectable()
export class CreateDropdownService {
  projectTypes: OptionModel[] = [];
  projectStatuses: OptionModel[] = [];
  services: OptionModel[] = [];
  domains: OptionModel[] = [];
  currencies: OptionModel[] = [];
  entities: OptionModel[] = [];
  languages: OptionModel[] = [];
  tags: OptionModel[] = [];
  timezones: OptionModel[] = [];

  setProjectTypes(data: any) {
    this.projectTypes = CommonHelper.dropdownToOptionModels(data.projectTypes);
  }

  setProjectStatuses(data: any) {
    this.projectStatuses = CommonHelper.dropdownToOptionModels(data.projectStatuses);
  }

  setServices(data: any) {
    this.services = CommonHelper.dropdownToOptionModels(data.services);
  }

  setDomains(data: any) {
    this.domains = CommonHelper.dropdownToOptionModels(data.domains);
  }

  setCurrencies(data: any) {
    this.currencies = CommonHelper.dropdownToOptionModels(data.currencies);
  }

  setEntities(data: any) {
    this.entities = CommonHelper.dropdownToOptionModels(data.entities);
  }

  setLanguages(data: any) {
    this.languages = CommonHelper.dropdownToOptionModels(data.languages);
  }
  setTags(data: any) {
    this.tags = CommonHelper.dropdownToOptionModels(data.tags);
  }
  setTimezones(data: any) {
    this.timezones = CommonHelper.dropdownToOptionModels(data.timezones);
  }

  setCreateDropdown(data: any) {
    this.setProjectTypes(data);
    this.setProjectStatuses(data);
    this.setServices(data);
    this.setDomains(data);
    this.setCurrencies(data);
    this.setEntities(data);
    this.setLanguages(data);
    this.setTags(data);
    this.setTimezones(data);
  }
}
