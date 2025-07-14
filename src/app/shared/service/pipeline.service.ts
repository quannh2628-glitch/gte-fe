import { Injectable } from '@angular/core';
import { HttpService } from '@service/http.service';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class PipelineService {
  constructor(private http: HttpService) {}

  getClientOrLeadInfo(query: string): Observable<any> {
    return this.http.get(`pipeline/clients-and-leads?input=${query}`);
  }

  getStaffUnderList(): Observable<any> {
    return this.http.get(`pipeline/dropdown-staff-under`);
  }

  getDropdownItems() {
    return this.http.get(`pipeline/dropdown-items`);
  }

  create(body: any) {
    return this.http.post(`pipeline`, body);
  }

  getDealList(staff: string, closedMonth: number, closedYear: number, searchText: string) {
    return this.http.get(`pipeline?staff=${staff}&closedMonth=${closedMonth}&closedYear=${closedYear}&searchText=${searchText}`);
  }

  getDetail(id: string) {
    return this.http.get(`pipeline/${id}`);
  }

  getDealRevenue(staff: string, closedMonth: number, closedYear: number, searchText: string) {
    return this.http.get(
      `pipeline/deal-revenue?staff=${staff}&closedMonth=${closedMonth}&closedYear=${closedYear}&searchText=${searchText}`,
    );
  }

  update(id: string, body: any) {
    return this.http.put(`pipeline/${id}`, body);
  }

  updateDealStage(id: string, stage: number, isSyncLeadStage: boolean) {
    const body = {
      newStage: stage,
      isSyncLeadStage,
    };
    return this.http.put(`pipeline/update-dealstage/${id}`, body);
  }

  delete(id: string) {
    return this.http.delete(`pipeline/${id}`);
  }

  getActivity(id: string) {
    return this.http.get(`pipeline/activities/${id}`);
  }

  getTagableStaff(id: string) {
    return this.http.get(`pipeline/activities/tagable-staffs/${id}`);
  }

  saveActivity(param: { content: string; dealId: string; parentId: string }) {
    return this.http.post(`pipeline/activities`, param);
  }

  updateActivity(id: string, body: any) {
    return this.http.put(`pipeline/activities/${id}`, body);
  }

  deleteActivity(id: string) {
    return this.http.delete(`pipeline/activities/${id}`);
  }
}
