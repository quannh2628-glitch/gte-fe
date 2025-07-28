import { Injectable } from '@angular/core';
import { ConfirmationService } from 'primeng/api';
import { DialogService, DynamicDialogRef } from 'primeng/dynamicdialog';
import { ConfirmDialogComponent } from '../component/confirm-dialog/confirm-dialog.component';

@Injectable({
  providedIn: 'root',
})
export class ConfirmDialogService {
  ref: DynamicDialogRef | undefined;

  constructor(
    private confirmationService: ConfirmationService,
    private dialogService: DialogService,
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

  confirmDelete(message = 'Are you sure to delete this record?', title = 'Warning') {
    this.ref = this.dialogService.open(ConfirmDialogComponent, {
      showHeader: false,
      width: '400px',
      data: { message, title, icon: 'confirm-delete' },
      closable: false,
      dismissableMask: true,
    });
    return this.ref?.onClose;
  }

  confirmUnsave(message = 'Data is not saved. Are  you sure to leave?', title = 'Warning') {
    this.ref = this.dialogService.open(ConfirmDialogComponent, {
      showHeader: false,
      width: '400px',
      data: { message, title, icon: 'confirm-unsave' },
      closable: false,
      dismissableMask: true,
    });
    return this.ref?.onClose;
  }

  confirmSync(message = 'Do you want to sync this Deal stage to Lead stage?', title = 'Message') {
    this.ref = this.dialogService.open(ConfirmDialogComponent, {
      showHeader: false,
      width: '400px',
      data: { message, title, icon: 'confirm-sync' },
      closable: false,
      dismissableMask: true,
    });
    return this.ref?.onClose;
  }

  confirmLogout(message = 'Are you sure you want to logout?', title = 'Warning') {
    this.ref = this.dialogService.open(ConfirmDialogComponent, {
      showHeader: false,
      width: '400px',
      data: { message, title, icon: 'confirm-logout' },
      closable: false,
      dismissableMask: true,
    });
    return this.ref?.onClose;
  }

  confirmProcess(message = 'Are you sure you want to continue process?', title = 'Warning') {
    this.ref = this.dialogService.open(ConfirmDialogComponent, {
      showHeader: false,
      width: '400px',
      data: { message, title, icon: 'confirm-warning' },
      closable: false,
      dismissableMask: true,
    });
    return this.ref?.onClose;
  }
}
