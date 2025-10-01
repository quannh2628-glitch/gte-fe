import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { DialogSize } from '@enum/dialog.enum';
import { ActBtnCancel, ActBtnSave, ActionButtonModel } from '@model/base/action-button.model';
import { ApiResponseModel } from '@model/base/api-response.model';
import { OptionModel } from '@model/base/option.model';
import { ToastService } from '@service/toast.service';
import { ProjectTableModel } from '../../../model/project-table.model';
import { ProjectLangPairModel } from '../../../model/workflow.model';
import { WorkflowService } from '../../../service/workflow.service';

@Component({
  selector: 'app-new-task-form',
  templateUrl: './new-task-form.component.html',
  styleUrl: './new-task-form.component.scss',
})
export class NewTaskFormComponent implements OnChanges {
  @Input() visible = false;
  @Input() project?: ProjectTableModel;
  @Input() langPair?: ProjectLangPairModel;
  @Output() visibleChange = new EventEmitter<boolean>();
  @Output() reload = new EventEmitter<void>();
  dialogSize = DialogSize;
  actionList: ActionButtonModel[] = [
    { ...ActBtnSave, label: 'Apply', command: () => this.onSave() },
    { ...ActBtnCancel, command: () => this.onClose() },
  ];
  mForm: FormGroup;
  submitted = false;
  tasks: OptionModel[] = [];
  previousTasks: OptionModel[] = [];
  constructor(
    private fb: FormBuilder,
    private workflowService: WorkflowService,
    private toastService: ToastService,
  ) {
    this.mForm = this.fb.group({
      taskType: [null, [Validators.required]],
      prevTask: [null, [Validators.required]],
    });
  }
  ngOnChanges(changes: SimpleChanges): void {
    const { project } = changes;
    if (project && project.currentValue) {
      this.workflowService
        .getPreviousTask(this.project!.id, this.langPair!.sourceLanguage, this.langPair!.targetLanguage)
        .subscribe((res: ApiResponseModel) => {
          if (res.succeeded) {
            this.previousTasks = (res.data || []).map((item: any) => ({ value: item.value, label: item.text }));
            return;
          }
          this.toastService.responseError(res);
        });
      this.workflowService
        .getTask(this.project!.id, this.langPair!.sourceLanguage, this.langPair!.targetLanguage)
        .subscribe((res: ApiResponseModel) => {
          if (res.succeeded) {
            this.tasks = (res.data || []).map((item: any) => ({ value: item.id, label: item.code }));
          }
        });
    }
  }
  onSave() {}
  onClose() {}

  get taskType() {
    return this.mForm.get('taskType') as FormControl;
  }

  get prevTask() {
    return this.mForm.get('prevTask') as FormControl;
  }
}
