import { Injectable } from '@angular/core';
import { CrudService } from '@service/crud-service';
import { HttpService } from '@service/http.service';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ClientBpProductLineService implements CrudService {
  constructor(private http: HttpService) {}

  create(body: any): Observable<any> {
    return this.http.post('client/client-bp/product-line', body);
  }

  delete(id: string): Observable<any> {
    return this.http.delete(`client/client-bp/product-line/${id}`);
  }

  getAll(): Observable<any> {
    throw new Error('Method not implemented');
  }

  getPage(body: any): Observable<any> {
    const { clientId, pageNumber, pageSize } = body;
    return this.http.get(`client/client-bp/product-line?clientId=${clientId}&pageNumber=${pageNumber}&pageSize=${pageSize}`);
  }

  getById(id: string): Observable<any> {
    return this.http.get(`client/client-bp/product-line/${id}`);
  }

  update(id: string, item: any): Observable<any> {
    return this.http.put(`client/client-bp/product-line/${id}`, item);
  }

  getDropdownItems(): Observable<any> {
    return this.http.get('client/client-bp/product-line/dropdown-items');
  }
}
