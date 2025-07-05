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

  getById(testId: string | number): Observable<any> {
    return this.http.get(`supplier/test-result/${testId}`);
  }

  create(body: any, opt?: any): Observable<any> {
    return this.http.post('supplier/test-result', body);
  }

  update(id: string | number, item: any): Observable<any> {
    throw new Error('Method not implemented.');
  }

  delete(id: string): Observable<any> {
    return this.http.delete(`supplier/test-result/${id}`);
  }

  download(id: string) {
    return this.http.get(`files/download/${id}`, {
      responseType: 'blob',
    });
  }
}
