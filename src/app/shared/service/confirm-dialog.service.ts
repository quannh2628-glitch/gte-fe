import { Injectable } from '@angular/core';
import { ConfirmationService } from 'primeng/api';

@Injectable({
  providedIn: 'root',
})
export class ConfirmDialogService {
  constructor(
    private confirmationService: ConfirmationService,
  ) {}

  confirm(message: string, accept: () => void, reject: () => void) {
    this.confirmationService.confirm({
      acceptLabel: 'OK',
      rejectLabel: 'Cancel',
      rejectButtonStyleClass: 'p-button-outlined',
      message,
      accept: () => accept(),
      reject: () => reject(),
    });
  }
}
