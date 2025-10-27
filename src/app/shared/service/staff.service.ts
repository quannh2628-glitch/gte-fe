import { Injectable } from '@angular/core';
import { CrudService } from '@service/crud-service';
import { HttpService } from '@service/http.service';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class StaffService implements CrudService {
  constructor(private http: HttpService) {}

  getPage(body: any): Observable<any> {
    return this.http.post('staff', body);
  }

  getSales() {
    return this.http.get('staff/active-sales');
  }

  getSaleAMPM(): Observable<any> {
    return this.http.get('staff/active-sales-am-pm');
  }

  getSaleAMPMNA(): Observable<any> {
    return this.http.get('staff/active-sales-am-pm-na');
  }

  getSaleAM(): Observable<any> {
    return this.http.get(`staff/active-sales-am`);
  }

  getSaleAMNA(): Observable<any> {
    return this.http.get(`staff/active-sales-am-na`);
  }

  getActiveVM(): Observable<any> {
    return this.http.get(`staff/active-vm`);
  }

  getPM(): Observable<any> {
    return this.http.get(`staff/active-pm`);
  }

  getPMNA(): Observable<any> {
    return this.http.get(`staff/active-pm-na`);
  }

  create(body: any, opt?: any): Observable<any> {
    throw new Error('Method not implemented.');
  }

  delete(id: string): Observable<any> {
    throw new Error('Method not implemented.');
  }

  getAll(): Observable<any> {
    throw new Error('Method not implemented.');
  }

  getById(id: string | number): Observable<any> {
    throw new Error('Method not implemented.');
  }

  update(id: string | number, item: any): Observable<any> {
    throw new Error('Method not implemented.');
  }
}
