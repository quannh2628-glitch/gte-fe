import { Injectable } from '@angular/core';
import { OptionModel } from '@model/base/option.model';

@Injectable()
export class InvoicingDataService {
  cutoffDateTypes: OptionModel[] = [];
  paymentTermDayTypes: OptionModel[] = [];
  paymentMethods: OptionModel[] = [];

  toOptionModels(data: any[]): OptionModel[] {
    return (data || []).map((item) => ({
      value: item.value,
      label: item.text,
    }));
  }

  setCutoffDateTypes(data: any) {
    this.cutoffDateTypes = this.toOptionModels(data.cutoffDateTypes);
  }

  setPaymentTermDayTypes(data: any) {
    this.paymentTermDayTypes = this.toOptionModels(data.paymentTermDayTypes);
  }

  setPaymentMethods(data: any) {
    this.paymentMethods = this.toOptionModels(data.paymentMethods);
  }
}
