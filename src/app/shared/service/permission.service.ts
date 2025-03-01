import { Injectable } from '@angular/core';
import { HttpService } from '@service/http.service';

@Injectable({
  providedIn: 'root',
})
export class PermissionService {
  constructor(private http: HttpService) {}

  getPermissionLayers() {
    return this.http.get(`permission/layer`);
  }

  getPermissionRoles(roleId: number) {
    return this.http.get(`permission/role/${roleId}`);
  }

  getPermissionStaffs(staffId: string) {
    return this.http.get(`permission/staff/${staffId}`);
  }

  updateRole(roleId: number, data: any) {
    return this.http.put(`permission/role/${roleId}`, data);
  }

  updateStaff(staffId: string, data: any) {
    return this.http.put(`permission/staff/${staffId}`, data);
  }
}
