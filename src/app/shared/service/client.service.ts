import { Injectable } from '@angular/core';
import { HttpService } from '@service/http.service';

@Injectable({
  providedIn: 'root',
})
export class ClientService {
  constructor(private readonly http: HttpService) {}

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

  delete(id: string) {
    return this.http.delete(`client/${id}`);
  }

  search(query: string) {
    const body = {
      pageNumber: 1,
      pageSize: 10,
      searchText: query,
    };
    return this.http.post('client/quick-search', body);
  }

  export(body: any) {
    return this.http.post(`client/export-data`, body, { responseType: 'blob' });
  }

  getClientProductionProfile(clientId: string) {
    return this.http.get(`client/client-pp?clientId=${clientId}`);
  }

  saveClientProductionProfile(body: any) {
    return this.http.post(`client/client-pp`, body);
  }

  getClientPPPortalSystemList(clientId: string, pageNumber: number, pageSize: number) {
    return this.http.get(`client/client-pp/portal-system?clientId=${clientId}&pageNumber=${pageNumber}&pageSize=${pageSize}`);
  }

  createClientPPPortalSystem(body: any) {
    return this.http.post(`client/client-pp/portal-system`, body);
  }

  getClientPPPortalSystem(id: string) {
    return this.http.post(`client/client-pp/portal-system/${id}`);
  }

  updateClientPPPortalSystem(id: string, body: any) {
    return this.http.post(`client/client-pp/portal-system/${id}`, body);
  }

  deleteClientPPPortalSystem(id: string) {
    return this.http.delete(`client/client-pp/portal-system/${id}`);
  }

  getClientPPHistoryList(clientId: string) {
    return this.http.get(`client/client-pp/history?clientId=${clientId}`);
  }
}
