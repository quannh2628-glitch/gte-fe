import { Injectable } from '@angular/core';
import { Resolve } from '@angular/router';
import { ToastService } from '@service/toast.service';
import { map } from 'rxjs';
import { ResourceRequestService } from '../service/resource-request.service';

@Injectable({
  providedIn: 'root',
})
export class ResultDropdownResolver implements Resolve<any> {
  constructor(
    private requestResultService: ResourceRequestService,
    private toastService: ToastService,
  ) {}

  resolve() {
    return this.requestResultService.getDropdown().pipe(
      map((res: any) => {
        if (res.succeeded) {
          return res.data;
        }
        this.toastService.responseError(res);
        return [];
      }),
    );
  }
}
