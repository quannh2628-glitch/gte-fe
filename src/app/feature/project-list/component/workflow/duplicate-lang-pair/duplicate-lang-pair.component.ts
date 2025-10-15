import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { DialogSize } from '@enum/dialog.enum';
import { ActBtnCancel, ActBtnSave, ActionButtonModel } from '@model/base/action-button.model';
import { ApiResponseModel } from '@model/base/api-response.model';
import { ToastService } from '@service/toast.service';
import { ProjectTableModel } from '../../../model/project-table.model';
import { ProjectLangPairModel } from '../../../model/workflow.model';
import { WorkflowService } from '../../../service/workflow.service';

@Component({
  selector: 'app-duplicate-lang-pair',
  templateUrl: './duplicate-lang-pair.component.html',
  styleUrl: './duplicate-lang-pair.component.scss',
})
export class DuplicateLangPairComponent implements OnInit {
  @Input() visible = false;
  @Input() project?: ProjectTableModel;
  @Input() langPair?: ProjectLangPairModel;
  @Output() visibleChange = new EventEmitter<boolean>();
  @Output() reload = new EventEmitter<void>();
  dialogSize = DialogSize;
  langPairs: ProjectLangPairModel[] = [];
  allTaskCodes: { id: string; code: string; checked?: boolean }[] = [];
  actionList: ActionButtonModel[] = [
    { ...ActBtnSave, label: 'Apply', command: () => this.onSave() },
    { ...ActBtnCancel, command: () => this.onClose() },
  ];
  constructor(
    private workflowService: WorkflowService,
    private toastService: ToastService,
  ) {}

  ngOnInit(): void {
    this.workflowService.getLanguagePairs(this.project!.id).subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        this.langPairs = (res.data as ProjectLangPairModel[]).map((item: any) => {
          return {
            ...item,
            checked: item.sourceLanguage != this.langPair?.sourceLanguage || item.targetLanguage != this.langPair?.targetLanguage,
          };
        });

        (this.langPairs || []).forEach((langPair: ProjectLangPairModel) => {
          this.workflowService
            .allTaskCodesByLanguagePair(this.project!.id, langPair.sourceLanguage, langPair.targetLanguage)
            .subscribe((res: ApiResponseModel) => {
              if (res.succeeded) {
                langPair.tasks = (res.data || []).map((item: any) => {
                  return {
                    ...item,
                    checked: langPair.checked,
                  };
                });
                this.allTaskCodes = [...this.allTaskCodes, ...langPair.tasks];
                return;
              }
              this.toastService.responseError(res);
            });
        });
        return;
      }
      this.toastService.responseError(res);
    });
  }

  onClose() {
    this.visibleChange.emit(false);
  }

  onSave() {
    const checkLangPairs = this.langPairs.filter((langPair: ProjectLangPairModel) => langPair.checked);
    const checkTasks = this.allTaskCodes.filter((task: any) => task.checked);
    if (checkTasks.length == 0) {
      this.toastService.error('Both LPs and Tasks must be selected.');
      return;
    }
    this.workflowService.duplicateLangPair(checkLangPairs, checkTasks).subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        this.toastService.success('LP Task(s) are duplicated!');
        this.reload.emit();
        this.onClose();
        return;
      }
      this.toastService.responseError(res);
    });
  }

  onToggleLangPair(item: ProjectLangPairModel) {
    item.tasks.forEach((task: any) => {
      task.checked = item.checked;
    });
  }

  onToggleTask(item: { id: string; code: string; checked?: boolean }) {
    const langPair = this.langPairs.find((langPair: ProjectLangPairModel) => langPair.tasks?.find((task: any) => task.id == item.id));
    if (langPair) {
      langPair.checked = langPair.tasks.every((task: any) => task.checked);
    }
  }
}
