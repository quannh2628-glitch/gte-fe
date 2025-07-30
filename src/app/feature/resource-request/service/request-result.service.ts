import { Injectable } from '@angular/core';
import { CrudService } from '@service/crud-service';
import { HttpService } from '@service/http.service';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class RequestResultService implements CrudService {
  constructor(private http: HttpService) {}

  getAll(): Observable<any> {
    throw new Error('Method not implemented.');
  }

  getPage(body: any): Observable<any> {
    return this.http.get(
      `supplier/resource-request/result?requestId=${body.requestId}&pageNumber=${body.pageNumber}&pageSize=${body.pageSize}`,
    );
  }

  getById(id: string | number): Observable<any> {
    return this.http.get(`supplier/resource-request/result/${id}`);
  }

  create(body: any, opt?: any): Observable<any> {
    return this.http.post(`supplier/resource-request/result`, body);
  }

  update(id: string | number, body: any): Observable<any> {
    return this.http.put(`supplier/resource-request/result/${id}`, body);
  }

  delete(id: string): Observable<any> {
    return this.http.delete(`supplier/resource-request/result/${id}`);
  }

  downloadFile(id: string) {
    return this.http.get(`files/download/${id}`, {
      responseType: 'blob',
    });
  }

  assignRequest(id: string | undefined, body: any) {
    return this.http.post(`supplier/resource-request/assign/${id}`, body);
  }
}
