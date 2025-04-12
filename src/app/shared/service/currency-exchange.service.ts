import { Injectable } from '@angular/core';
import { CrudService } from '@service/crud-service';
import { Observable, of } from 'rxjs';
import { HttpService } from './http.service';

@Injectable({
  providedIn: 'root',
})
export class CurrencyExchangeService implements CrudService {
  constructor(private http: HttpService) {}

  getAll(): Observable<any> {
    return of({});
  }

  delete(id: string): Observable<any> {
    return of({});
  }

  getPage(body: any): Observable<any> {
    const { pageNumber, pageSize } = body;
    return this.http.get(`currency?pageNumber=${pageNumber}&pageSize=${pageSize}`);
  }

  currencyLog(id: string) {
    return this.http.get(`currency/log/${id}`);
  }

  getById(id: number) {
    return this.http.get(`currency/exchange-rate/${id}`);
  }

  create(data: any) {
    return this.http.post('currency/exchange-rate', data);
  }

  update(id: string, data: any) {
    return this.http.put(`currency/exchange-rate/${id}`, data);
  }
}
