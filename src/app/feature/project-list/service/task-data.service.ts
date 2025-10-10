import { Injectable } from '@angular/core';
import { OptionModel } from '@model/base/option.model';
import { CommonHelper } from '../../../shared/helper/common.helper';

@Injectable()
export class TaskDataService {
  previousTasks: OptionModel[] = [];
  timezones: OptionModel[] = [];
  requiredDeliverables: OptionModel[] = [];
  catTools: OptionModel[] = [];
  domains: OptionModel[] = [];

  setPreviousTasks(data: any) {
    if (!data.previousTasks || data.previousTasks.length === 0) {
      this.previousTasks = [{ value: -1, label: 'No previous' }];
      return;
    }
    this.previousTasks = CommonHelper.dropdownToOptionModels(data.previousTasks);
  }

  setTimezones(data: any) {
    this.timezones = CommonHelper.dropdownToOptionModels(data.timezones);
  }

  setRequiredDeliverables(data: any) {
    this.requiredDeliverables = CommonHelper.dropdownToOptionModels(data.requiredDeliverables);
  }

  setCatTools(data: any) {
    this.catTools = CommonHelper.dropdownToOptionModels(data.catTools);
  }

  setDomains(data: any) {
    this.domains = CommonHelper.dropdownToOptionModels(data.domains);
  }

  setEditDropdown(data: any) {
    this.setPreviousTasks(data);
    this.setTimezones(data);
    this.setRequiredDeliverables(data);
    this.setCatTools(data);
    this.setDomains(data);
  }
}
