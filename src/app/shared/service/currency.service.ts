import { Injectable } from '@angular/core';
import { ParamModel } from '@model/base/filter.model';
import { CrudService } from '@service/crud-service';
import { data } from 'autoprefixer';
import { Observable } from 'rxjs';
import { HttpService } from './http.service';

@Injectable({
  providedIn: 'root',
})
export class CurrencyService implements CrudService {
  constructor(private http: HttpService) {}

  getAll(): Observable<any> {
    return this.http.get('currency/all');
  }

  create(data: any) {
    return this.http.post('currency', data);
  }

  update(id: string, data: any) {
    return this.http.put(`currency/${id}`, data);
  }

  delete(id: string): Observable<any> {
    return this.http.delete(`currency/${id}`);
  }

  getPage(body: any): Observable<any> {
    const { pageNumber, pageSize } = body;
    return this.http.get(`currency?pageNumber=${pageNumber}&pageSize=${pageSize}`);
  }

  getById(id: string) {
    return this.http.get(`currency/${id}`);
  }

  currencyLog(id: string, params: ParamModel) {
    return this.http.get(`currency/log/${id}?pageNumber=${params.pageNumber}&pageSize=${params.pageSize}`);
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
