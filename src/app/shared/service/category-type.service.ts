import { Injectable } from '@angular/core';
import { ApiResponseModel } from '@model/base/api-response.model';
import { HttpService } from '@service/http.service';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CategoryTypeService {
  categoryTypeList$ = new BehaviorSubject<any>([]);

  constructor(private http: HttpService) {}

  getCategoryTypeList() {
    this.http.get('category/type').subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        this.categoryTypeList$.next((res.data || []).map((i: any) => ({ label: i.name, value: i.id })));
      }
    });
  }
}
