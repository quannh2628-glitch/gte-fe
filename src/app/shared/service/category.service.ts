import { Injectable } from '@angular/core';
import { CrudService } from '@service/crud-service';
import { HttpService } from '@service/http.service';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CategoryService implements CrudService {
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

  getPage(body: any): Observable<any> {
    const { type, pageNumber, pageSize } = body;
    return this.http.get(`category/category-by-type/${type}?pageNumber=${pageNumber}&pageSize=${pageSize}`);
  }

  getById(id: string | number): Observable<any> {
    return this.http.get(`category/${id}`);
  }

  getAll() {
    return this.http.get(`category/category-by-type`);
  }

  getCategoryTypeList() {
    return this.http.get('category/type');
  }
}
