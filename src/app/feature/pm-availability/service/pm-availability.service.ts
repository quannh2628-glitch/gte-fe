import { Injectable } from '@angular/core';
import { CrudService } from '@service/crud-service';
import { HttpService } from '@service/http.service';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class PMAvailabilityService implements CrudService {
  constructor(private http: HttpService) {}
  getAll(): Observable<any> {
    throw new Error('Method not implemented.');
  }
  getPage(body: any): Observable<any> {
    return this.http.post('staff-availability/get-list', body);
  }
  getById(id: string | number): Observable<any> {
    throw new Error('Method not implemented.');
  }
  create(body: any, opt?: any): Observable<any> {
    throw new Error('Method not implemented.');
  }
  update(id: string | number, item: any): Observable<any> {
    throw new Error('Method not implemented.');
  }
  delete(id: string): Observable<any> {
    throw new Error('Method not implemented.');
  }

  getFilterDropdown(): Observable<any> {
    return this.http.get('staff-availability/dropdown-items-for-filter');
  }
}
