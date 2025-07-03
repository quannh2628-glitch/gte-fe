import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, Resolve, RouterStateSnapshot } from '@angular/router';
import { ApiResponseModel } from '@model/base/api-response.model';
import { ToastService } from '@service/toast.service';
import { map, of } from 'rxjs';
import { SupplierService } from './supplier.service';

@Injectable({
  providedIn: 'root',
})
export class ProductionDropdownResolver implements Resolve<any> {
  constructor(
    private service: SupplierService,
    private toastService: ToastService,
  ) {}
  resolve() {
    return this.service.getDropdownProduction().pipe(
      map((res: ApiResponseModel) => {
        if (res.succeeded) {
          return res.data;
        }
        this.toastService.responseError(res);
        return of({});
      }),
    );
  }
}
