import { Injectable } from '@angular/core';
import { OptionModel } from '@model/base/option.model';

@Injectable()
export class BusinessDataService {
  testimonial: OptionModel[] = [];

  serviceTypes: OptionModel[] = [];
  services: OptionModel[] = [];
  expertises: OptionModel[] = [];
  languages: OptionModel[] = [];
  units: OptionModel[] = [];
  priceStatus: OptionModel[] = [];

  toOptionModels(data: any[]) {
    return (data || []).map((item) => ({
      label: item.text,
      value: item.value,
    }));
  }

  setTestimonial(data: any) {
    this.testimonial = this.toOptionModels(data.testimonial);
  }

  setServiceTypes(data: any) {
    this.serviceTypes = this.toOptionModels(data.serviceTypes);
  }

  setServices(data: any) {
    this.services = this.toOptionModels(data.services);
  }

  setExpertises(data: any) {
    this.expertises = this.toOptionModels(data.expertises);
  }

  setLanguages(data: any) {
    this.languages = this.toOptionModels(data.languages);
  }

  setUnits(data: any) {
    this.units = this.toOptionModels(data.units);
  }

  setPriceStatus(data: any) {
    this.priceStatus = this.toOptionModels(data.priceStatus);
  }
}
