import { Injectable } from '@angular/core';
import { HttpService } from '@service/http.service';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class StaffService {
  constructor(private http: HttpService) {}

  getList(body: any): Observable<any> {
    return this.http.post('staff', body);
  }

  getSales() {
    return this.http.get('staff/active-sales');
  }

  getSaleAMPM(): Observable<any> {
    return this.http.get('staff/active-sales-am-pm');
  }

  getSaleAM(): Observable<any> {
    return this.http.get(`staff/active-sales-am`);
  }

  getSaleAMNA(): Observable<any> {
    return this.http.get(`staff/active-sales-am-na`);
  }

  getPM(): Observable<any> {
    return this.http.get(`staff/active-pm`);
  }
}
