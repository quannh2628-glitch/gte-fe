import { Injectable } from '@angular/core';
import { HttpService } from '@service/http.service';

@Injectable({
  providedIn: 'root'
})
export class RoleService {
  constructor(private http: HttpService) {
  }

  list() {
    return this.http.get(`role`);
  }
  all() {
    return this.http.get(`role/all`);
  }
}
