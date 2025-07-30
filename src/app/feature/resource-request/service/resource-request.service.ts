import { HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { CrudService } from '@service/crud-service';
import { HttpService } from '@service/http.service';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ResourceRequestService implements CrudService {
  constructor(private http: HttpService) {}

  getAll(): Observable<any> {
    throw new Error('Method not implemented.');
  }

  getPage(body: any): Observable<any> {
    return this.http.post('supplier/resource-request/get-list', body);
  }

  public getById(id: string) {
    return this.http.get(`supplier/resource-request/${id}`);
  }

  public create(body: any) {
    return this.http.post('supplier/resource-request', body);
  }

  public update(id: string, body: any) {
    return this.http.put(`supplier/resource-request/${id}`, body);
  }

  public delete(id: string) {
    return this.http.delete(`supplier/resource-request/${id}`);
  }

  filterDropdown() {
    return this.http.get('supplier/resource-request/dropdown-items-for-filter');
  }

  createDropdown() {
    return this.http.get('supplier/resource-request/dropdown-items-for-create');
  }

  quickSearch(query: string) {
    const body = {
      pageNumber: 1,
      pageSize: 10,
      searchText: query,
    };
    return this.http.post('supplier/resource-request/quick-search-for-submit-resource-request', body, {
      headers: new HttpHeaders({
        'X-Ignore-Loader': 'true',
      }),
    });
  }

  cancel(id: string, value: any) {
    const body = {
      cancelReason: value,
    };
    return this.http.post(`supplier/resource-request/cancel/${id}`, body);
  }

  duplicate(id: string) {
    return this.http.post(`supplier/resource-request/duplicate/${id}`);
  }

  claim(id: string) {
    return this.http.post(`supplier/resource-request/claim/${id}`);
  }

  getDropdown() {
    return this.http.get('supplier/resource-request/result/dropdown-item');
  }

  setStatus(requestId: string, number: number) {
    return this.http.put(`supplier/resource-request/status/${requestId}?status=${number}`);
  }

  downloadFile(id: string) {
    return this.http.get(`files/download/${id}`, {
      responseType: 'blob',
    });
  }

  getCompleteRequest(id: string) {
    return this.http.get(`supplier/resource-request/complete?requestId=${id}`);
  }

  completeRequest(body: any) {
    return this.http.post(`supplier/resource-request/complete`, body);
  }

  uploadFile(supplierId: string, file: File | undefined) {
    const formData = new FormData();
    formData.append('resourceRequestFile', file!);
    return this.http.put(`supplier/resource-request/upload-file/${supplierId}`, formData);
  }
}
