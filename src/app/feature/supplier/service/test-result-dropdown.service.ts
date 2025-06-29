import { Injectable } from '@angular/core';
import { OptionModel } from '@model/base/option.model';

@Injectable()
export class TestResultDropdownService {
  languages: OptionModel[] = [];
  domains: OptionModel[] = [];
  services: OptionModel[] = [];
  testResults: OptionModel[] = [];

  toOptionModels(data: any[]): OptionModel[] {
    return (data || []).map((item) => ({
      value: item.value,
      label: item.text,
    }));
  }

  setLanguages(data: any) {
    this.languages = this.toOptionModels(data.languages);
  }

  setDomains(data: any) {
    this.domains = this.toOptionModels(data.domains);
  }

  setServices(data: any) {
    this.services = this.toOptionModels(data.services);
  }

  setTestResults(data: any) {
    this.testResults = this.toOptionModels(data.testResults);
  }

  setFilter(testResultDropdown: any) {
    this.setLanguages(testResultDropdown);
    this.setDomains(testResultDropdown);
    this.setServices(testResultDropdown);
    this.setTestResults(testResultDropdown);
  }
}
