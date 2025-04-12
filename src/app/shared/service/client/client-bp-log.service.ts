import { Injectable } from '@angular/core';
import { CrudService } from '@service/crud-service';
import { HttpService } from '@service/http.service';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ClientBpLogService implements CrudService {
  constructor(private http: HttpService) {}

  getPage(body: any) {
    const { pageNumber, pageSize, clientId } = body;
    return this.http.get(`client/client-bp/history?clientId=${clientId}&pageNumber=${pageNumber}&pageSize=${pageSize}`);
  }

  create(body: any): Observable<any> {
    throw new Error('Method not implemented.');
  }

  delete(id: string): Observable<any> {
    throw new Error('Method not implemented.');
  }

  getAll(): Observable<any> {
    throw new Error('Method not implemented.');
  }

  getById(id: string): Observable<any> {
    throw new Error('Method not implemented.');
  }

  update(id: string, item: any): Observable<any> {
    throw new Error('Method not implemented.');
  }
}
