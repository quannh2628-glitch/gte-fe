import { HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { RoleEnum } from '@enum/permission.enum';
import { HttpService } from '@service/http.service';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ProjectService {
  constructor(private http: HttpService) {}

  create(body: any): Observable<any> {
    return this.http.post('project', body);
  }

  getTableFilterDropdown() {
    return this.http.get('project/dropdown-items-for-filter');
  }
  getCreateDropdown() {
    return this.http.get('project/dropdown-items-for-create');
  }

  quickSearchClient(searchText: string) {
    return this.http.get(`project/client-quick-search?PageNumber=1&PageSize=10&SearchText=${searchText}`, {
      headers: new HttpHeaders({
        'X-Ignore-Loader': 'true',
      }),
    });
  }

  quickSearchStaff(role: RoleEnum[], textSearch: string) {
    const roles = role.map((r) => `RoleCodes=${r}`).join('&');
    return this.http.get(`staff/quick-search-by-role?${roles}&PageNumber=1&PageSize=10&SearchText=${textSearch}`, {
      headers: new HttpHeaders({
        'X-Ignore-Loader': 'true',
      }),
    });
  }

  getPage(body: any) {
    return this.http.post('project/get-list', body);
  }

  complete(body: any) {
    return this.http.post('project/complete', body);
  }

  getHoEmail(projectId: String) {
    return this.http.get(`project/ho-email/${projectId}`);
  }

  seHoEmail(formData: FormData) {
    return this.http.post(`project/ho-email`, formData);
  }

  lockPreviousMonth(body: any) {
    return this.http.post(`project/lock-month`, body);
  }

  lockProject(id: string) {
    return this.http.post(`project/lock/${id}`);
  }

  unlockProject(id: string) {
    return this.http.post(`project/unlock/${id}`);
  }

  getLeadProjectInfo(leadId: string) {
    return this.http.get(`/api/project/test-project/${leadId}`);
  }

  getById(id: string) {
    return this.http.get(`project/${id}`);
  }

  update(id: string, body: any) {
    return this.http.put(`project/${id}`, body);
  }
}
