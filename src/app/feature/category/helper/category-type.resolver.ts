import { Injectable } from '@angular/core';
import { Resolve } from '@angular/router';
import { ApiResponseModel } from '@model/base/api-response.model';
import { CategoryService } from '@service/category.service';
import { ToastService } from '@service/toast.service';
import { map, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CategoryTypeResolver implements Resolve<any> {
  constructor(
    private categoryService: CategoryService,
    private toastService: ToastService,
  ) {}

  resolve(): Observable<any> {
    return this.categoryService.getCategoryTypeList().pipe(
      map((res: ApiResponseModel) => {
        if (res.succeeded) {
          return res.data.map((item: any) => ({ label: item.name, value: item.id }));
        }
        this.toastService.error(res.message);
        return [];
      }),
    );
  }
}
