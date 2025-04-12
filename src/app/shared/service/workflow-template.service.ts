import { Injectable } from '@angular/core';
import { CrudService } from '@service/crud-service';
import { HttpService } from '@service/http.service';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class WorkflowTemplateService implements CrudService {
  constructor(private http: HttpService) {}

  getAll(): Observable<any> {
    return this.http.get('workflow-template');
  }

  getPage(body: any): Observable<any> {
    const { pageNumber, pageSize } = body;
    return this.http.get(`workflow-template?pageNumber=${pageNumber}&pageSize=${pageSize}`);
  }

  getById(id: string): Observable<any> {
    return this.http.get(`workflow-template/${id}`);
  }

  create(data: any) {
    return this.http.post(`workflow-template`, data);
  }

  update(id: string, data: any) {
    return this.http.put(`workflow-template/${id}`, data);
  }

  delete(id: string) {
    return this.http.delete(`workflow-template/${id}`);
  }
}
