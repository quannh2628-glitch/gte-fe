import { Injectable } from '@angular/core';
import { CrudService } from '@service/crud-service';
import { HttpService } from '@service/http.service';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class SupplierService implements CrudService {
  constructor(private http: HttpService) {}

  getAll(): Observable<any> {
    throw new Error('Method not implemented.');
  }

  getPage(body: any): Observable<any> {
    return this.http.post(`supplier/get-list`, body);
  }

  getById(id: string | number): Observable<any> {
    return this.http.get(`supplier/${id}`);
  }

  create(body: any, opt?: any): Observable<any> {
    return this.http.post(`supplier`, body, opt);
  }

  update(id: string | number, item: any): Observable<any> {
    throw new Error('Method not implemented.');
  }

  delete(id: string): Observable<any> {
    throw new Error('Method not implemented.');
  }

  getDropdownFilter() {
    return this.http.get('supplier/dropdown-items-for-filter');
  }

  getDropdownCreate() {
    return this.http.get('supplier/dropdown-items-for-create');
  }

  getDropdownEdit() {
    return this.http.get('supplier/dropdown-items-for-edit');
  }

  quickSearch(query: string) {
    return this.http.get(`supplier/quick-search?SearchText=${query}`);
  }

  getList(body: any): Observable<any> {
    return this.http.post(`supplier/get-list`, body);
  }
}
