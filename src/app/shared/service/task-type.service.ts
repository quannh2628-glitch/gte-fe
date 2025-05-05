import { Injectable } from '@angular/core';
import { ApiResponseModel } from '@model/base/api-response.model';
import { OptionModel } from '@model/base/option.model';
import { CrudService } from '@service/crud-service';
import { HttpService } from '@service/http.service';
import { BehaviorSubject, Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class TaskTypeService implements CrudService {
  constructor(private http: HttpService) {}

  priceUnitList$ = new BehaviorSubject<any>([]);
  priceUnitList: OptionModel[] = [];

  getPriceUnitList() {
    if (this.priceUnitList.length == 0) {
      this.getPriceUnits().subscribe((res: ApiResponseModel) => {
        if (res.succeeded) {
          this.priceUnitList$.next((res.data || []).map((i: any) => ({ label: i.name, value: i.id })));
        }
      });
    }
  }

  getAll() {
    return of([]);
  }

  getPage(body: any): Observable<any> {
    const { pageNumber, pageSize } = body;
    return this.http.get(`task-type?pageNumber=${pageNumber}&pageSize=${pageSize}`);
  }

  getById(id: string): Observable<any> {
    return this.http.get(`task-type/${id}`);
  }

  create(data: any) {
    return this.http.post(`task-type`, data);
  }

  update(id: string, data: any) {
    return this.http.put(`task-type/${id}`, data);
  }

  delete(id: string) {
    return this.http.delete(`task-type/${id}`);
  }

  getPriceUnits() {
    return this.http.get(`task-type/price-unit`);
  }

  all() {
    return this.http.get(`task-type`);
  }

  getExchangeRateList(id: string) {
    return this.http.get(`task-type/exchange-rate/${id}`);
  }

  saveExchangeRate(body: any) {
    return this.http.post(`task-type/exchange-rate`, body);
  }
}
