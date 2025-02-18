import { Injectable } from '@angular/core';
import { HttpService } from '@service/http.service';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  constructor(private http: HttpService) {
  }

  getProfile() {
    return this.http.get(`profile`);
  }
}
