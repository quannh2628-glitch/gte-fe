import { Injectable } from '@angular/core';
import { CrudService } from '@service/crud-service';
import { HttpService } from '@service/http.service';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class SupplierFeedbackService implements CrudService {
  constructor(private http: HttpService) {}

  getAll(): Observable<any> {
    throw new Error('Method not implemented.');
  }

  getPage(param: any): Observable<any> {
    return this.http.get(
      `supplier/translator-feedback-by-supplier/${param.supplierId}?Type=${param.type}&PageNumber=${param.pageNumber}&PageSize=${param.pageSize}`,
      param,
    );
  }

  getById(id: string | number): Observable<any> {
    throw new Error('Method not implemented.');
  }

  getDropdown() {
    return this.http.get('supplier/dropdown-items-for-translator-feedback');
  }

  create(supplierId: string, body: any) {
    return this.http.post(`supplier/translator-feedback/${supplierId}`, body);
  }

  update(id: string | number, body: any) {
    return this.http.put(`supplier/translator-feedback/${id}`, body);
  }

  delete(id: string) {
    return this.http.delete(`supplier/translator-feedback/${id}`);
  }

  getFeedbacks(id: string) {
    return this.http.get(`supplier/all-translator-feedbacks/${id}`);
  }
}
