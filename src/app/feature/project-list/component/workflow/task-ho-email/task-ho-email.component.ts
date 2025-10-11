import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { DialogMode, DialogSize } from '@enum/dialog.enum';
import { ActBtnCancel, ActBtnEmail } from '@model/base/action-button.model';
import { ApiResponseModel } from '@model/base/api-response.model';
import { OptionModel } from '@model/base/option.model';
import { ConfirmDialogService } from '@service/confirm-dialog.service';
import { ToastService } from '@service/toast.service';
import { TaskHoEmailModel } from '../../../model/task-ho-email.model';
import { WorkflowDataService } from '../../../service/workflow-data.service';
import { WorkflowService } from '../../../service/workflow.service';

@Component({
  selector: 'app-task-ho-email',
  templateUrl: './task-ho-email.component.html',
  styleUrl: './task-ho-email.component.scss',
})
export class TaskHoEmailComponent implements OnChanges, OnInit {
  @Input() visible = false;
  @Input() hoEmail?: TaskHoEmailModel;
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
  uploadingFiles: any[] = [];
  cList: OptionModel[] = [];
  constructor(
    private fb: FormBuilder,
    private workflowService: WorkflowService,
    private toastService: ToastService,
    private confirmService: ConfirmDialogService,
  ) {
    this.mForm = this.fb.group({
      sender: [{ value: '', disabled: true }, [Validators.required]],
      to: [{ value: '', disabled: true }],
      cc: [[]],
      bcc: [[]],
      filteredBcc: [[]],
      subject: ['', [Validators.required]],
      content: ['', [Validators.required]],
    });
  }
  ngOnInit(): void {}

  ngOnChanges(changes: SimpleChanges): void {
    const { hoEmail } = changes;
    if (hoEmail && hoEmail.currentValue) {
      this.sender.setValue(`${this.hoEmail?.senderName} [${this.hoEmail?.senderEmail}]`);
      this.to.setValue(this.hoEmail!.toEmails.join(', '));
      this.subject.setValue(this.hoEmail!.subject);
      this.emailContent.setValue(this.hoEmail!.content);
      this.cList = (this.hoEmail?.responsibles || []).map((i) => ({ label: i, value: i }));
    }
  }

  onSave() {
    this.submitted = true;
    if (!this.mForm.valid) {
      return;
    }
    const formData = new FormData();
    this.hoEmail!.toEmails.forEach((email: string) => {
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
    this.workflowService.seHoEmail(formData).subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        this.toastService.success('Task is assigned and HO email is sent to the Supplier!');
        this.visibleChange.emit(false);
        this.reload.emit();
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

  get subject() {
    return this.mForm.get('subject') as FormControl;
  }

  get emailContent() {
    return this.mForm.get('content') as FormControl;
  }
}
