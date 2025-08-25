import { Injectable } from '@angular/core';
import { OptionModel } from '@model/base/option.model';
import { CommonHelper } from '../../../shared/helper/common.helper';

@Injectable()
export class TableFilterDropdownService {
  clients: OptionModel[] = [];
  statuses: OptionModel[] = [];
  sales: OptionModel[] = [];
  aMs: OptionModel[] = [];
  pMs: OptionModel[] = [];
  currencies: OptionModel[] = [];
  entities: OptionModel[] = [];
  commTypes: OptionModel[] = [];

  setClients(data: any) {
    this.clients = CommonHelper.dropdownToOptionModels(data.clients);
  }

  setStatuses(data: any) {
    this.statuses = CommonHelper.dropdownToOptionModels(data.statuses);
  }

  setSales(data: any) {
    this.sales = CommonHelper.dropdownToOptionModels(data.sales);
  }

  setAMs(data: any) {
    this.aMs = CommonHelper.dropdownToOptionModels(data.aMs);
  }

  setPMs(data: any) {
    this.pMs = CommonHelper.dropdownToOptionModels(data.pMs);
  }

  setCurrencies(data: any) {
    this.currencies = CommonHelper.dropdownToOptionModels(data.currencies);
  }

  setEntities(data: any) {
    this.entities = CommonHelper.dropdownToOptionModels(data.entities);
  }

  setCommTypes(data: any) {
    this.commTypes = CommonHelper.dropdownToOptionModels(data.commTypes);
  }

  setFilter(data: any) {
    this.setClients(data);
    this.setStatuses(data);
    this.setSales(data);
    this.setAMs(data);
    this.setPMs(data);
    this.setCurrencies(data);
    this.setEntities(data);
    this.setCommTypes(data);
  }
}
