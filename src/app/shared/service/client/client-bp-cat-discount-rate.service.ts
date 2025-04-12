import { Injectable } from '@angular/core';
import { CrudService } from '@service/crud-service';
import { HttpService } from '@service/http.service';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ClientBpCatDiscountRateService implements CrudService {
  constructor(private http: HttpService) {}

  create(body: any): Observable<any> {
    return this.http.post('client/client-bp/cat-discount-rate', body);
  }

  delete(id: string): Observable<any> {
    return this.http.delete(`client/client-bp/cat-discount-rate/${id}`);
  }

  getAll(): Observable<any> {
    return of(undefined);
  }

  getPage(body: any): Observable<any> {
    const { clientId, pageNumber, pageSize } = body;
    return this.http.get(`client/client-bp/cat-discount-rate?clientId=${clientId}&pageNumber=${pageNumber}&pageSize=${pageSize}`);
  }

  getById(id: string): Observable<any> {
    return this.http.get(`client/client-bp/cat-discount-rate/${id}`);
  }

  update(id: string, item: any): Observable<any> {
    return this.http.put(`client/client-bp/cat-discount-rate/${id}`, item);
  }
}
