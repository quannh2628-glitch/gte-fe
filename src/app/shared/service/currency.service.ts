import { Injectable } from '@angular/core';
import { HttpService } from './http.service';

@Injectable({
  providedIn: 'root',
})
export class CurrencyService {
  constructor(private http: HttpService) {}

  create(data: any) {
    return this.http.post('currency', data);
  }

  update(id: string, data: any) {
    return this.http.put(`currency/${id}`, data);
  }

  list(pageNumber: number, pageSize: number) {
    return this.http.get(`currency?pageNumber=${pageNumber}&pageSize=${pageSize}`);
  }

  currencyLog(id: string) {
    return this.http.get(`currency/log/${id}`);
  }

  exchangeRateList(id: number) {
    return this.http.get(`currency/exchange-rate/${id}`);
  }

  createExchangeRate(data: any) {
    return this.http.post('currency/exchange-rate', data);
  }

  updateExchangeRate(id: string, data: any) {
    return this.http.put(`currency/exchange-rate/${id}`, data);
  }
}
