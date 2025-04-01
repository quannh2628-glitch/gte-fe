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

  getListActiveSalesAmPm(){
    return this.http.get('staff/active-sales-am-pm');
  }

  getListActiveSalesAm(){
    return this.http.get(`staff/active-sales-am`);
  }

  getListActiveSalesAmNa(){
    return this.http.get('staff/active-sales-am-na');
  }

  getListActivePm(){
    return this.http.get('staff/active-pm');
  }

  getListActiveSales(){
    return this.http.get('staff/active-sales');
  }
}
