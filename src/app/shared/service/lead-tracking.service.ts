import { Injectable } from '@angular/core';
import { HttpService } from '@service/http.service';
import { Observable } from 'rxjs';
import { HttpParams } from '@angular/common/http';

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
    };
    return this.http.put(`lead-tracking/update-shortname/${id}`, body);
  }

  getShortNameTestProject(id: string): Observable<any> {
    return this.http.get(`lead-tracking/shortname-for-test-project/${id}`);
  }

  getShortNameCreateClient(id: string): Observable<any> {
    return this.http.get(`lead-tracking/shortname-for-client/${id}`);
  }

  approval(id: string, isApprove: boolean): Observable<any> {
    const params = new HttpParams().set('isApprove', isApprove.toString());
    return this.http.put(`lead-tracking/approval/${id}`, null, { params });
  }
  downloadProof(id: string) {
    return this.http.get(`files/download/${id}`, {
      responseType: 'blob',
    });
  }

  export(body: any) {
    return this.http.post(`lead-tracking/export-data`, body, { responseType: 'blob' });
  }
}
