import { Injectable } from '@angular/core';
import { CrudService } from '@service/crud-service';
import { HttpService } from '@service/http.service';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ClientBpCatDiscountRateService implements CrudService {
  constructor(private httpService: HttpService) {}

  create(body: any): Observable<any> {
    return this.httpService.post('client/client-bp/cat-discount-rate', body);
  }

  delete(id: string): Observable<any> {
    return this.httpService.delete(`client/client-bp/cat-discount-rate/${id}`);
  }

  getAll(): Observable<any> {
    return of(undefined);
  }

  getById(id: string): Observable<any> {
    return this.httpService.get(`client/client-bp/cat-discount-rate/${id}`);
  }

  update(id: string, item: any): Observable<any> {
    return this.httpService.put(`client/client-bp/cat-discount-rate/${id}`, item);
  }
}
