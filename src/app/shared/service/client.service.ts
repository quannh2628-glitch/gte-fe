import { Injectable } from '@angular/core';
import { HttpService } from '@service/http.service';

@Injectable({
  providedIn: 'root',
})
export class ClientService {
  constructor(private readonly http: HttpService) {
  }

  list(body: any) {
    return this.http.post(`client/get-list`, body);
  }
  getLeadById(id: string) {
    return this.http.get(`lead-tracking/${id}`);
  }

  getClientById(id: string) {
    return this.http.get(`client/${id}`);
  }
  getDropdownItems() {
    return this.http.get('client/dropdown-items');
  }

  create(body: any) {
    return this.http.post('client', body);
  }
  update(id: string, body: any) {
    return this.http.put(`client/${id}`, body);
  }
}
