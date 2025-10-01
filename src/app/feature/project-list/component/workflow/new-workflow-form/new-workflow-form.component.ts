import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ButtonType } from '@enum/button.type';
import { DialogMode, DialogSize } from '@enum/dialog.enum';
import { ActBtnCancel, ActBtnSave, ActionButtonModel } from '@model/base/action-button.model';
import { ApiResponseModel } from '@model/base/api-response.model';
import { ConfirmDialogService } from '@service/confirm-dialog.service';
import { ToastService } from '@service/toast.service';
import { ProjectTableModel } from '../../../model/project-table.model';
import { WorkflowOptionModel } from '../../../model/workflow-form.model';
import { ProjectLangPairModel } from '../../../model/workflow.model';
import { WorkflowService } from '../../../service/workflow.service';

@Component({
  selector: 'app-new-workflow-form',
  templateUrl: './new-workflow-form.component.html',
  styleUrl: './new-workflow-form.component.scss',
})
export class NewWorkflowFormComponent implements OnInit {
  @Input() visible = false;
  @Input() project?: ProjectTableModel;
  @Input() langPair!: ProjectLangPairModel;
  @Output() visibleChange = new EventEmitter<boolean>();
  @Output() reload = new EventEmitter<void>();

  dialogSize = DialogSize;
  dialogMode = DialogMode;
  buttonType = ButtonType;
  actionList: ActionButtonModel[] = [
    { ...ActBtnSave, command: () => this.onSave() },
    { ...ActBtnCancel, command: () => this.onClose() },
  ];
  mForm: FormGroup;
  submitted = false;
  workflowList: WorkflowOptionModel[] = [];
  constructor(
    private fb: FormBuilder,
    private workflowService: WorkflowService,
    private toastService: ToastService,
    private confirmService: ConfirmDialogService,
  ) {
    this.mForm = this.fb.group({
      workflow: [null, Validators.required],
    });
  }
  ngOnInit(): void {
    this.workflowService.getWorkflowList().subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        this.workflowList = res.data as WorkflowOptionModel[];
        return;
      }
      this.toastService.responseError(res);
    });
  }

  onSave() {
    this.submitted = true;
    if (this.mForm.invalid) {
      return;
    }
    this.workflowService
      .saveWorkflow(this.project!.id, this.workflow.value.id, this.langPair!.sourceLanguage, this.langPair!.targetLanguage)
      .subscribe((res: ApiResponseModel) => {
        if (res.succeeded) {
          this.toastService.success('Workflow is added!');
          this.visibleChange.emit(false);
          this.reload.emit();
          return;
        }
        this.toastService.responseError(res);
      });
  }

  onClose() {
    if (this.isChanged()) {
      this.confirmService.confirmUnsave()?.subscribe((confirmed: boolean) => {
        if (confirmed) {
          this.visibleChange.emit(false);
        }
      });
      return;
    }
    this.visibleChange.emit(false);
  }

  isChanged() {
    if (this.workflow.value) {
      return true;
    }
    return false;
  }
  get workflow() {
    return this.mForm.get('workflow') as FormControl;
  }
}
