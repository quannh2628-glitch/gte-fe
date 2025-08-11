import { Injectable } from '@angular/core';
import { HttpService } from '@service/http.service';

@Injectable({
  providedIn: 'root',
})
export class ProjectService {
  constructor(private http: HttpService) {}

  getCreateDropdown() {
    return this.http.get('project/dropdown-items-for-create');
  }
}
