import { Injectable } from '@angular/core';
import { HttpService } from '@service/http.service';

@Injectable({
  providedIn: 'root'
})
export class CategoryService {
  constructor(private http: HttpService) {
  }

  create(data: any) {
    return this.http.post('category', data);
  }

  update(id: string, data: any) {
    return this.http.put(`category/${id}`, data);
  }

  delete(id: string) {
    return this.http.delete(`category/${id}`);
  }

  list() {
    return this.http.get('category');
  }
}
