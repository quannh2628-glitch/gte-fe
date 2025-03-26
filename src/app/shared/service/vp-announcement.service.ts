import { Injectable } from '@angular/core';
import { HttpService } from '@service/http.service';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class VPAnnouncementService {
  constructor(private http: HttpService) {}

  list() {
    return this.http.get(`vendor-notify`);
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
