import { Injectable } from '@angular/core';
import { CrudService } from '@service/crud-service';
import { HttpService } from '@service/http.service';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class VPAnnouncementService implements CrudService {
  constructor(private http: HttpService) {}

  getAll(): Observable<any> {
    return of([]);
  }

  getPage(body: any): Observable<any> {
    const { pageNumber, pageSize } = body;
    return this.http.get(`vendor-notify?PageNumber=${pageNumber}&PageSize=${pageSize}`);
  }

  getById(id: string): Observable<any> {
    return this.http.get(`vendor-notify/${id}`);
  }

  create(data: any) {
    return this.http.post(`vendor-notify`, data);
  }

  update(id: string, data: any) {
    return this.http.put(`vendor-notify/${id}`, data);
  }

  delete(id: string): Observable<any> {
    return of([]);
  }
}
