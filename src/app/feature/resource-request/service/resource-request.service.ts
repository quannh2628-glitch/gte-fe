import { Injectable } from '@angular/core';
import { HttpService } from '@service/http.service';

@Injectable({
  providedIn: 'root',
})
export class ResourceRequestService {
  constructor(private http: HttpService) {}

  public getByPage(body: any) {
    return this.http.post('resource-request/get-by-page', body);
  }

  public getById(id: string) {
    return this.http.get(`resource-request/${id}`);
  }

  public create(body: any) {
    return this.http.post('resource-request', body);
  }

  public update(id: string, body: any) {
    return this.http.put(`resource-request/${id}`, body);
  }

  public delete(id: string) {
    return this.http.delete(`resource-request/${id}`);
  }
}
