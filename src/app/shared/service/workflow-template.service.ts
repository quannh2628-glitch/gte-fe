import { Injectable } from '@angular/core';
import { HttpService } from '@service/http.service';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class WorkflowTemplateService {
  constructor(private http: HttpService) {}
  list(pageNumber: number, pageSize: number): Observable<any> {
    return this.http.get(`workflow-template?pageNumber=${pageNumber}&pageSize=${pageSize}`);
  }

  get(id: string): Observable<any> {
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
