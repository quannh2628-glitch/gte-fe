import { Injectable } from '@angular/core';
import { Resolve } from '@angular/router';
import { ApiResponseModel } from '@model/base/api-response.model';
import { ToastService } from '@service/toast.service';
import { map } from 'rxjs';
import { SupplierService } from './supplier.service';

@Injectable({ providedIn: 'root' })
export class TestResultDropdownResolve implements Resolve<any> {
  constructor(
    private service: SupplierService,
    private toastService: ToastService,
  ) {}

  resolve() {
    return this.service.getDropdownTestResult().pipe(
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
