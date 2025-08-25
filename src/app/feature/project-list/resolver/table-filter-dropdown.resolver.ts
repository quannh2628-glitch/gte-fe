import { Injectable } from '@angular/core';
import { Resolve } from '@angular/router';
import { ApiResponseModel } from '@model/base/api-response.model';
import { ToastService } from '@service/toast.service';
import { map } from 'rxjs';
import { ProjectService } from '../service/project.service';

@Injectable({
  providedIn: 'root',
})
export class TableFilterDropdownResolver implements Resolve<any> {
  constructor(
    private projectService: ProjectService,
    private toastService: ToastService,
  ) {}
  resolve() {
    return this.projectService.getTableFilterDropdown().pipe(
      map((res: ApiResponseModel) => {
        if (res.succeeded) {
          return res.data;
        } else {
          this.toastService.error(res.message);
        }
      }),
    );
  }
}
