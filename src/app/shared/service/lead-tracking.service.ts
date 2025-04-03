import { Injectable } from '@angular/core';
import { HttpService } from '@service/http.service';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class LeadTrackingService {
  constructor(private http: HttpService) {}

  getDropdownItems(): Observable<any> {
    return this.http.get('lead-tracking/dropdown-items');
  }

  getList(request: any): Observable<any> {
    return this.http.post('lead-tracking/get-list', request);
  }

  create(data: any): Observable<any> {
    return this.http.post('lead-tracking', data);
  }

  get(id: string): Observable<any> {
    return this.http.get(`lead-tracking/${id}`);
  }

  update(id: string, data: any): Observable<any> {
    return this.http.put(`lead-tracking/${id}`, data);
  }

  createClient(id: string) {
    return this.http.get(`lead-tracking/shortname-for-client/${id}`);
  }

  updateShortName(id: string, name: string) {
    const body = {
      shortName: name,
    }
    return this.http.put(`lead-tracking/update-shortname/${id}`, body);
  }
}
