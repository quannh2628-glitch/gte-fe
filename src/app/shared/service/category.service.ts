import { Injectable } from '@angular/core';
import { HttpService } from '@service/http.service';

@Injectable({
  providedIn: 'root',
})
export class CategoryService {
  constructor(private http: HttpService) {}

  create(typeId: number, data: any) {
    return this.http.post(`category?typeId=${typeId}`, data);
  }

  update(id: string, data: any) {
    return this.http.put(`category/${id}`, data);
  }

  delete(id: string) {
    return this.http.delete(`category/${id}`);
  }

  list(type: number, pageNumber: number, pageSize: number) {
    return this.http.get(`category/category-by-type/${type}?pageNumber=${pageNumber}&pageSize=${pageSize}`);
  }
}
