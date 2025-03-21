import { Injectable } from '@angular/core';
import { HttpService } from '@service/http.service';
import { Observable } from 'rxjs';
import { LeadTrackingRequestModel } from '@model/lead-tracking/lead-tracking-filter.model';

@Injectable({
  providedIn: 'root',
})
export class LeadTrackingService {
  constructor(private http: HttpService) {}

  getDropdownItems(): Observable<any> {
    return this.http.get('lead-tracking/dropdown-items');
  }

  getList(request: LeadTrackingRequestModel): Observable<any> {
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
}
