import { Injectable } from '@angular/core';
import { HttpService } from '@service/http.service';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class EntityService {
  constructor(private http: HttpService) {}

  list(pageNumber: number, pageSize: number): Observable<any> {
    return this.http.get(`entity?pageNumber=${pageNumber}&pageSize=${pageSize}`);
  }

  get(id: string): Observable<any> {
    return this.http.get(`entity/${id}`);
  }

  create(data: any) {
    return this.http.post(`entity`, data);
  }

  update(id: string, data: any) {
    return this.http.put(`entity/${id}`, data);
  }

  delete(id: string) {
    return this.http.delete(`entity/${id}`);
  }

  getBankInfo(id: string): Observable<any> {
    return this.http.get(`entity/bank-info/${id}`);
  }

  createBankInfo(data: any) {
    return this.http.post(`entity/bank-info`, data);
  }
}
