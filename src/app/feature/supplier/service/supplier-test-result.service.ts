import { Injectable } from '@angular/core';
import { ParamModel } from '@model/base/filter.model';
import { CrudService } from '@service/crud-service';
import { HttpService } from '@service/http.service';
import { Observable } from 'rxjs';

@Injectable()
export class SupplierTestResultService implements CrudService {
  constructor(private http: HttpService) {}

  getAll(): Observable<any> {
    throw new Error('Method not implemented.');
  }

  getPage(param: any): Observable<any> {
    return this.http.get(`supplier/test-result-by-supplier/${param.supplierId}?PageNumber=${param.pageNumber}&PageSize=${param.pageSize}`);
  }

  getById(id: string | number): Observable<any> {
    throw new Error('Method not implemented.');
  }

  create(body: any, opt?: any): Observable<any> {
    throw new Error('Method not implemented.');
  }

  update(id: string | number, item: any): Observable<any> {
    throw new Error('Method not implemented.');
  }

  delete(id: string): Observable<any> {
    throw new Error('Method not implemented.');
  }
}
