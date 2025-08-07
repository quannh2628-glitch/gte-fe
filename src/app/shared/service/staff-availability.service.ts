import { Injectable } from '@angular/core';
import { HttpService } from '@service/http.service';

@Injectable({
  providedIn: 'root',
})
export class StaffAvailabilityService {
  constructor(private http: HttpService) {}

  staffStatusDropDown() {
    return this.http.get('staff-availability/dropdown-items-for-update-staff-status');
  }

  getStatus() {
    return this.http.get('staff-availability/check-status');
  }

  setStatus(data: any) {
    return this.http.post('staff-availability/update-status', data);
  }
}
