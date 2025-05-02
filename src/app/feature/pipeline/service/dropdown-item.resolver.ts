import { Injectable } from '@angular/core';
import { Resolve } from '@angular/router';
import { ApiResponseModel } from '@model/base/api-response.model';
import { PipelineService } from '@service/pipeline.service';
import { map, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class DropdownItemResolver implements Resolve<any> {
  constructor(private pipelineService: PipelineService) {}

  resolve(): Observable<any> {
    return this.pipelineService.getDropdownItems().pipe(
      map((res: ApiResponseModel) => {
        return res.data;
      }),
    );
  }
}
