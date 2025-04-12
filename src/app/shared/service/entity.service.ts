import { Injectable } from '@angular/core';
import { CrudService } from '@service/crud-service';
import { HttpService } from '@service/http.service';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class EntityService implements CrudService {
  constructor(private http: HttpService) {}

  getPage(body: any): Observable<any> {
    const { pageNumber, pageSize } = body;
    return this.http.get(`entity?pageNumber=${pageNumber}&pageSize=${pageSize}`);
  }

  create(data: any) {
    return this.http.post(`entity`, data);
  }

  update(id: string, data: any) {
    return this.http.put(`entity/${id}`, data);
  }

  delete(id: string): Observable<any> {
    throw new Error('Method not implemented.');
  }

  getBankInfo(id: string): Observable<any> {
    return this.http.get(`entity/bank-info/${id}`);
  }

  createBankInfo(data: any) {
    return this.http.post(`entity/bank-info`, data);
  }

  getAll(): Observable<any> {
    throw new Error('Method not implemented.');
  }

  getById(id: string | number): Observable<any> {
    return this.http.get(`entity/${id}`);
  }
}
