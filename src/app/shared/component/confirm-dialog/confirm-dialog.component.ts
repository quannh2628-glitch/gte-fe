import { Component } from '@angular/core';
import { ButtonType } from '@enum/button.type';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';

@Component({
  selector: 'app-confirm-dialog',
  templateUrl: './confirm-dialog.component.html',
  styleUrl: './confirm-dialog.component.scss',
})
export class ConfirmDialogComponent {
  icon = '';
  title = '';
  message = '';
  buttonType = ButtonType;

  constructor(
    public ref: DynamicDialogRef,
    public config: DynamicDialogConfig,
  ) {
    this.icon = config.data?.icon;
    this.title = config.data?.title || '';
    this.message = config.data?.message || '';
  }

  confirm() {
    this.ref.close(true);
  }

  cancel() {
    this.ref.close(false);
  }

  close() {
    this.ref.close(null);
  }
}
