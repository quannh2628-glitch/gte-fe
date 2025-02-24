import { Injectable } from '@angular/core';
import { HttpService } from '@service/http.service';

@Injectable({
  providedIn: 'root'
})
export class DepartmentService {
  constructor(private http: HttpService) {
  }

  list() {
    return this.http.get(`department`);
  }
}
