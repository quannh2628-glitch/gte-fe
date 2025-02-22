import { Injectable } from '@angular/core';
import { HttpService } from '@service/http.service';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  constructor(private http: HttpService) {
  }

  login(username: string, password: string) {
    const body = {
      username,
      password
    }
    return this.http.post('auth/sign-in', body);
  }
}
