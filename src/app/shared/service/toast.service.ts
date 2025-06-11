import { Injectable } from '@angular/core';
import { ApiResponseModel } from '@model/base/api-response.model';
import { MessageService } from 'primeng/api';

@Injectable({
  providedIn: 'root',
})
export class ToastService {
  constructor(private messageService: MessageService) {}

  success(message: string) {
    this.messageService.add({
      severity: 'success',
      summary: 'Success',
      detail: message,
    });
  }

  error(message: string) {
    this.messageService.add({
      severity: 'error',
      summary: 'Error',
      detail: message,
    });
  }

  responseError(response: ApiResponseModel) {
    if (response.errors?.length > 0) {
      this.error(response.errors.join('\n'));
    } else {
      this.error(response.message);
    }
  }
}
