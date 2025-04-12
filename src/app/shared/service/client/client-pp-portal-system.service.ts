import { Injectable } from '@angular/core';
import { CrudService } from '@service/crud-service';
import { HttpService } from '@service/http.service';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ClientPpPortalSystemService implements CrudService {
  constructor(private http: HttpService) {}

  create(body: any): Observable<any> {
    return this.http.post('client/client-pp/portal-system', body);
  }

  delete(id: string): Observable<any> {
    return this.http.delete(`client/client-pp/portal-system/${id}`);
  }

  getAll(): Observable<any> {
    return of(undefined);
  }

  getById(id: string): Observable<any> {
    return of(undefined);
  }

  getPage(body: any): Observable<any> {
    const { clientId, pageNumber, pageSize } = body;
    return this.http.get(`client/client-pp/portal-system?clientId=${clientId}&pageNumber=${pageNumber}&pageSize=${pageSize}`);;
  }

  update(id: string, item: any): Observable<any> {
    return this.http.put(`client/client-pp/portal-system/${id}`, item);
  }
}
