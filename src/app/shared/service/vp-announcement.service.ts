import { Injectable } from '@angular/core';
import { HttpService } from '@service/http.service';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class VPAnnouncementService {
  constructor(private http: HttpService) {}

  list(pageNumber: number, pageSize: number): Observable<any> {
    return this.http.get(`vendor-notify?PageNumber=${pageNumber}&PageSize=${pageSize}`);
  }

  get(id: string): Observable<any> {
    return this.http.get(`vendor-notify/${id}`);
  }

  create(data: any) {
    return this.http.post(`vendor-notify`, data);
  }

  update(id: string, data: any) {
    return this.http.put(`vendor-notify/${id}`, data);
  }
}
