import { Injectable } from '@angular/core';
import { Resolve } from '@angular/router';
import { ApiResponseModel } from '@model/base/api-response.model';
import { ToastService } from '@service/toast.service';
import { catchError, map, of } from 'rxjs';
import { PMAvailabilityService } from '../service/pm-availability.service';

@Injectable({
  providedIn: 'root',
})
export class FilterDropdownResolver implements Resolve<any> {
  constructor(
    private pmAvailabilityService: PMAvailabilityService,
    private toastService: ToastService,
  ) {}

  resolve() {
    return this.pmAvailabilityService.getFilterDropdown().pipe(
      map((res: ApiResponseModel) => {
        if (!res.succeeded) {
          this.toastService.responseError(res);
          return {};
        }
        return res.data;
      }),
      catchError((err) => {
        console.error(err);
        this.toastService.responseError(err);
        return of({});
      }),
    );
  }
}
