import { Injectable } from '@angular/core';
import { CrudService } from '@service/crud-service';
import { HttpService } from '@service/http.service';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ClientIpLegalInfoService implements CrudService {
  constructor(private httpService: HttpService) {}

  create(body: any): Observable<any> {
    return this.httpService.post('client/client-ip/legal-info', body);
  }

  delete(id: string): Observable<any> {
    return this.httpService.delete(`client/client-ip/legal-info/${id}`);
  }

  getAll(): Observable<any> {
    return of(undefined);
  }

  getById(id: string): Observable<any> {
    return this.httpService.get(`client/client-ip/legal-info/${id}`);
  }

  update(id: string, item: any): Observable<any> {
    return this.httpService.put(`client/client-ip/legal-info/${id}`, item);
  }
}
