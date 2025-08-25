import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { DialogMode, DialogSize } from '@enum/dialog.enum';
import { ActBtnCancel, ActBtnEmail } from '@model/base/action-button.model';
import { ApiResponseModel } from '@model/base/api-response.model';
import { FileModel } from '@model/file.model';
import { ConfirmDialogService } from '@service/confirm-dialog.service';
import { ToastService } from '@service/toast.service';
import { HoEmailModel } from '../../model/ho-email.model';
import { ProjectService } from '../../service/project.service';

@Component({
  selector: 'app-ho-email-form',
  templateUrl: './ho-email-form.component.html',
  styleUrl: './ho-email-form.component.scss',
})
export class HoEmailFormComponent implements OnChanges, OnInit {
  @Input() visible = false;
  @Input() item?: String;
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
  uploadingFilesModel: FileModel[] = [];
  uploadingFiles: any[] = [];
  hoEmailDetail?: HoEmailModel;
  constructor(
    private fb: FormBuilder,
    private projectService: ProjectService,
    private toastService: ToastService,
    private confirmService: ConfirmDialogService,
  ) {
    this.mForm = this.fb.group({
      sender: [{ value: '', disabled: true }, [Validators.required]],
      to: [[]],
      cc: [[]],
      bcc: [[]],
      filteredBcc: [[]],
      subject: ['', [Validators.required]],
      content: ['', [Validators.required]],
    });
  }
  ngOnInit(): void {
    this.projectService.getHoEmail(this.item!).subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        this.hoEmailDetail = res.data as HoEmailModel;
        this.sender.setValue(this.hoEmailDetail.sender);
        this.subject.setValue(this.hoEmailDetail.subject);
        this.emailContent.setValue(this.hoEmailDetail.content);
        this.to.setValue(this.hoEmailDetail.pmEmails);
        return;
      }
      this.toastService.responseError(res);
    });
  }

  ngOnChanges(changes: SimpleChanges): void {}

  onSave() {
    this.submitted = true;
    if (!this.mForm.valid) {
      return;
    }
    const formData = new FormData();
    this.to.value.forEach((email: string) => {
      formData.append('toEmails', email);
    });
    this.cc.value.forEach((email: string) => {
      formData.append('ccEmails', email);
    });
    this.bcc.value.forEach((email: string) => {
      formData.append('bccEmails', email);
    });
    formData.append('subject', this.subject.value);
    formData.append('content', this.emailContent.value);
    this.uploadingFiles.forEach((file: File) => {
      formData.append('attachments', file);
    });
    this.projectService.seHoEmail(formData).subscribe((res: ApiResponseModel) => {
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

  onUploadFileChange(event: any) {
    switch (event.type) {
      case 'add':
        const file = event.files[event.files.length - 1];
        this.uploadingFiles.push(file);
        this.uploadingFilesModel.push({ name: file.name });
        break;
      case 'remove':
        this.uploadingFiles.splice(event.idx, 1);
        this.uploadingFilesModel.splice(event.idx, 1);
        break;
    }
  }

  get numOfRecipients() {
    return this.to.value.length + this.cc.value.length + this.bcc.value.length;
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
