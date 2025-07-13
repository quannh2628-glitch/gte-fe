import { Injectable } from '@angular/core';
import { OptionModel } from '@model/base/option.model';
import { CommonHelper } from '../../../shared/helper/common.helper';

@Injectable()
export class FeedbackDropdownService {
  languages: OptionModel[] = [];
  domains: OptionModel[] = [];

  setLanguages(data: any) {
    this.languages = CommonHelper.dropdownToOptionModels(data.languages);
  }

  setDomains(data: any) {
    this.domains = CommonHelper.dropdownToOptionModels(data.domains);
  }

  setFilter(createDropdown: any) {
    this.setLanguages(createDropdown);
    this.setDomains(createDropdown);
  }
}
