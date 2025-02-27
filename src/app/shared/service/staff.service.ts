import { Injectable } from '@angular/core';
import { HttpService } from '@service/http.service';

@Injectable({
  providedIn: 'root',
})
export class StaffService {
  constructor(private http: HttpService) {}

  getList() {
    const body = {
      pageNumber: 1,
      pageSize: 50,
    };
    return this.http.post('staff', body);
  }
}
