import { HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ParamModel } from '@model/base/filter.model';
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
    return this.http.post('client/quick-search', body, {
      headers: new HttpHeaders({
        'X-Ignore-Loader': 'true',
      }),
    });
  }

  export(body: any) {
    return this.http.post(`client/export-data`, body, { responseType: 'blob' });
  }

  getEmailContact(id: string, page: ParamModel) {
    return this.http.get(`client/email-contact/${id}&pageNumber=${page.pageNumber}&pageSize=${page.pageSize}`);
  }

  manualSyncEmail(id: string) {
    return this.http.get(`client/email-contact/manual-sync/${id}`);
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

  getClientPPHistoryList(clientId: string) {
    return this.http.get(`client/client-pp/history?clientId=${clientId}`);
  }

  getClientIP(clientId: string) {
    return this.http.get(`client/client-ip?clientId=${clientId}`);
  }

  saveClientIP(body: any) {
    return this.http.post(`client/client-ip`, body);
  }

  getClientIPHistoryList(clientId: string, pageNumber: number, pageSize: number) {
    return this.http.get(`client/client-ip/history?clientId=${clientId}&pageNumber=${pageNumber}&pageSize=${pageSize}`);
  }

  getClientIPDropdownItems() {
    return this.http.get('client/client-ip/dropdown-items');
  }

  getClientIPPortalSystemList(clientId: string, pageNumber: number, pageSize: number) {
    return this.http.get(`client/client-ip/portal-system?clientId=${clientId}&pageNumber=${pageNumber}&pageSize=${pageSize}`);
  }

  getClientIPLegalInfoList(clientId: string, pageNumber: number, pageSize: number) {
    return this.http.get(`client/client-ip/legal-info?clientId=${clientId}&pageNumber=${pageNumber}&pageSize=${pageSize}`);
  }

  getClientIPRatingHistoryList(clientId: string, pageNumber: number, pageSize: number) {
    return this.http.get(`client/client-ip/rating?clientId=${clientId}&pageNumber=${pageNumber}&pageSize=${pageSize}`);
  }

  saveClientIPRating(body: any) {
    return this.http.post(`client/client-ip/rating`, body);
  }

  getClientBP(clientId: string) {
    return this.http.get(`client/client-bp?clientId=${clientId}`);
  }

  saveClientBP(body: any) {
    return this.http.post(`client/client-bp`, body);
  }

  getClientBPHistoryList(clientId: string, pageNumber: number, pageSize: number) {
    return this.http.get(`client/client-bp/history?clientId=${clientId}&pageNumber=${pageNumber}&pageSize=${pageSize}`);
  }

  getClientBPDropdownItems() {
    return this.http.get('client/client-bp/dropdown-items');
  }

  getClientBPPortalSystemList(clientId: string, pageNumber: number, pageSize: number) {
    return this.http.get(`client/client-bp/portal-system?clientId=${clientId}&pageNumber=${pageNumber}&pageSize=${pageSize}`);
  }

  getClientBPCatDiscountRateList(clientId: string, pageNumber: number, pageSize: number) {
    return this.http.get(`client/client-bp/cat-discount-rate?clientId=${clientId}&pageNumber=${pageNumber}&pageSize=${pageSize}`);
  }
}
