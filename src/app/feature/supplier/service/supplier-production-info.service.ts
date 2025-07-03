import { Injectable } from '@angular/core';
import { CrudService } from '@service/crud-service';
import { HttpService } from '@service/http.service';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class SupplierProductionInfoService implements CrudService {
  constructor(private http: HttpService) {}

  getAll(): Observable<any> {
    throw new Error('Method not implemented.');
  }

  getPage(body: any): Observable<any> {
    return this.http.get(
      `supplier/translator-production-by-supplier/${body.supplierId}?pageNumber=${body.pageNumber}&pageSize=${body.pageSize}`,
    );
  }

  getById(id: string | number): Observable<any> {
    return this.http.get(`supplier/translator-production/${id}`);
  }

  create(body: any): Observable<any> {
    const { supplierId, ...less } = body;
    return this.http.post(`supplier/translator-production/${supplierId}`, less);
  }

  update(id: string | number, body: any): Observable<any> {
    return this.http.put(`supplier/translator-production/${id}`, body);
  }

  delete(id: string): Observable<any> {
    throw new Error('Method not implemented.');
  }
}
