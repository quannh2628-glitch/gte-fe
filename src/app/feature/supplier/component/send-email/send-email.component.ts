import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { DialogMode, DialogSize } from '@enum/dialog.enum';
import { ActBtnCancel, ActBtnEmail, ActBtnSave } from '@model/base/action-button.model';
import { ApiResponseModel } from '@model/base/api-response.model';
import { ConfirmDialogService } from '@service/confirm-dialog.service';
import { ToastService } from '@service/toast.service';
import { FileSelectEvent } from 'primeng/fileupload';
import { SupplierTableModel } from '../../model/supplier-table.model';
import { SupplierService } from '../../service/supplier.service';

@Component({
  selector: 'app-send-email',
  templateUrl: './send-email.component.html',
  styleUrl: './send-email.component.scss',
})
export class SendEmailComponent implements OnChanges {
  @Input() visible = false;
  @Input() item?: SupplierTableModel;
  @Input() filter?: any;
  @Output() visibleChange = new EventEmitter();
  @Output() reload = new EventEmitter();
  @Output() changed = new EventEmitter();
  dialogSize = DialogSize;
  dialogMode = DialogMode;
  actionList = [
    { ...ActBtnEmail, command: () => this.onSave() },
    { ...ActBtnCancel, command: () => this.onClose() },
  ];
  mForm!: FormGroup;
  submitted = false;
  senderList: any[] = [];
  uploadingFiles: any[] = [];

  constructor(
    private fb: FormBuilder,
    private supplierService: SupplierService,
    private toastService: ToastService,
    private confirmService: ConfirmDialogService,
  ) {
    this.mForm = this.fb.group({
      sender: ['', [Validators.required]],
      to: [[]],
      cc: [[]],
      bcc: [[]],
      filteredBcc: [[]],
      subject: ['', [Validators.required]],
      content: ['', [Validators.required]],
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    const { filter } = changes;
    if (filter && filter.currentValue) {
      this.supplierService.getSupplierSendEmail(this.filter).subscribe((res: ApiResponseModel) => {
        if (res.succeeded) {
          const data = res.data as any;
          this.senderList = (data.emailSenders || []).map((i: any) => ({
            label: `${i.name} [${i.email}]`,
            value: i.id,
          }));
          this.filteredBcc.setValue(data.bccEmails);
          return;
        }
        this.toastService.responseError(res);
      });
    }
  }

  onSave() {
    this.submitted = true;
    if (!this.mForm.valid) {
      return;
    }

    this.supplierService.sendEmail(this.mForm, this.uploadingFiles).subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        this.toastService.success('Email is sent!');
        this.visibleChange.emit(false);
        return;
      }
      this.toastService.responseError(res);
    });
  }

  onClose() {
    if (
      this.sender.value ||
      (this.to.value && this.to.value.length !== 0) ||
      (this.cc.value && this.cc.value.length !== 0) ||
      (this.bcc.value && this.bcc.value.length !== 0) ||
      this.subject.value ||
      this.emailContent.value
    ) {
      this.confirmService.confirmUnsave()?.subscribe((confirmed: boolean) => {
        if (confirmed) {
          this.visibleChange.emit(false);
        }
      });
      return;
    }
    this.visibleChange.emit(false);
  }

  onSelectFile(event: FileSelectEvent) {
    this.uploadingFiles = event.currentFiles;
  }

  onRemoveFile(idx: number) {
    this.uploadingFiles.splice(idx, 1);
  }

  get totalRecipients() {
    return this.to.value.length + this.cc.value.length + this.bcc.value.length + this.filteredBcc.value.length;
  }

  get sender() {
    return this.mForm.get('sender') as FormControl;
  }

  get to() {
    return this.mForm.get('to') as FormControl;
  }

  get cc() {
    return this.mForm.get('cc') as FormControl;
  }

  get bcc() {
    return this.mForm.get('bcc') as FormControl;
  }

  get filteredBcc() {
    return this.mForm.get('filteredBcc') as FormControl;
  }

  get subject() {
    return this.mForm.get('subject') as FormControl;
  }

  get emailContent() {
    return this.mForm.get('content') as FormControl;
  }
}
