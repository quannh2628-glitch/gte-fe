import { Injectable } from '@angular/core';
import { HttpService } from '@service/http.service';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})

export class TaskTypeService {
  constructor(private http: HttpService) {}

  list() {
    return this.http.get(`task-type`);
  }

  get(id:string): Observable<any> {
    return this.http.get(`task-type/${id}`);
  }

  create(data: any) {
    return this.http.post(`task-type`, data);
  }

  update(id: string, data: any) {
    return this.http.put(`task-type/${id}`, data);
  }

  delete(id:string) {
    return this.http.delete(`task-type/${id}`);
  }

  getPriceUnits(){
    return this.http.get(`task-type/price-unit`);
  }
}
