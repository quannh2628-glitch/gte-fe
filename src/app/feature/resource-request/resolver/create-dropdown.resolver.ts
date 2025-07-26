import { Injectable } from '@angular/core';
import { Resolve } from '@angular/router';
import { ApiResponseModel } from '@model/base/api-response.model';
import { ToastService } from '@service/toast.service';
import { map } from 'rxjs';
import { ResourceRequestService } from '../service/resource-request.service';

@Injectable({
  providedIn: 'root',
})
export class CreateDropdownResolver implements Resolve<any> {
  constructor(
    private service: ResourceRequestService,
    private toastService: ToastService,
  ) {}

  resolve() {
    return this.service.createDropdown().pipe(
      map((res: ApiResponseModel) => {
        if (res.succeeded) {
          return res.data;
        }
        this.toastService.responseError(res);
        return {};
      }),
    );
  }
}
