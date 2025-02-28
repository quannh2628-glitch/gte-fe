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
}
