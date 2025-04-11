import { Injectable } from '@angular/core';
import { CrudService } from '@service/crud-service';
import { HttpService } from '@service/http.service';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class EntityBankinfoService implements CrudService {
  constructor(private http: HttpService) {}

  getPage(pageNumber: number, pageSize: number): Observable<any> {
    throw new Error('Method not implemented.');
  }

  update(id: string, data: any): Observable<any> {
    throw new Error('Method not implemented.');
  }

  delete(id: string): Observable<any> {
    throw new Error('Method not implemented.');
  }

  getById(id: string): Observable<any> {
    return this.http.get(`entity/bank-info/${id}`);
  }

  create(data: any) {
    return this.http.post(`entity/bank-info`, data);
  }

  getAll(): Observable<any> {
    throw new Error('Method not implemented.');
  }
}
