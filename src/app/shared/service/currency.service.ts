import { Injectable } from '@angular/core';
import { HttpService } from './http.service';

@Injectable({
  providedIn: 'root',
})
export class CurrencyService {
  constructor(private http: HttpService) {}

  create(data: any) {
    return this.http.post('currency', data);
  }

  update(id: string, data: any) {
    return this.http.put(`currency/${id}`, data);
  }

  delete(id: string) {
    return this.http.delete(`currency/${id}`);
  }

  byId(id: string) {
    return this.http.get(`currency/${id}`);
  }

  list() {
    return this.http.get('currency');
  }
}
