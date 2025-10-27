import { Injectable } from '@angular/core';
import { Resolve } from '@angular/router';
import { ClientService } from '@service/client.service';
import { StaffService } from '@service/staff.service';
import { ToastService } from '@service/toast.service';
import { forkJoin, map, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class DropdownItemResolver implements Resolve<any> {
  constructor(
    private clientService: ClientService,
    private staffService: StaffService,
    private toastService: ToastService,
  ) {}

  resolve(): Observable<any> {
    return forkJoin([
      this.clientService.getDropdownItems(),
      this.staffService.getSaleAMPMNA(),
      this.staffService.getSaleAM(),
      this.staffService.getSaleAMNA(),
      this.staffService.getPMNA(),
    ]).pipe(
      map(([dropdownItemsResult, saleAMPM, saleAMResult, saleAMNAResult, pmResult]) => {
        if (
          dropdownItemsResult.succeeded &&
          saleAMPM.succeeded &&
          saleAMResult.succeeded &&
          saleAMNAResult.succeeded &&
          pmResult.succeeded
        ) {
          return {
            ...dropdownItemsResult.data,
            clientFacings: saleAMPM.data,
            saleAMs: saleAMResult.data,
            saleAMNAs: saleAMNAResult.data,
            pms: pmResult.data,
          };
        }
        this.toastService.error('Has issue with client dropdown data');
        return {};
      }),
    );
  }
}
