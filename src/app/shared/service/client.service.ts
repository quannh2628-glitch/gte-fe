import { Injectable } from '@angular/core';
import { HttpService } from '@service/http.service';

@Injectable({
  providedIn: 'root',
})
export class ClientService {
  constructor(private readonly http: HttpService) {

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
