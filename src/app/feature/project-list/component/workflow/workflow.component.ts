import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { ButtonType } from '@enum/button.type';
import { ApiResponseModel } from '@model/base/api-response.model';
import { ToastService } from '@service/toast.service';
import { ProjectTableModel } from '../../model/project-table.model';
import { ProjectLangPairModel } from '../../model/workflow.model';
import { WorkflowDataService } from '../../service/workflow-data.service';
import { WorkflowService } from '../../service/workflow.service';

@Component({
  selector: 'app-workflow',
  templateUrl: './workflow.component.html',
  styleUrl: './workflow.component.scss',
})
export class WorkflowComponent implements OnInit {
  languagePairs: ProjectLangPairModel[] = [];
  project!: ProjectTableModel;
  @Output() visibleChange = new EventEmitter<boolean>();
  constructor(
    private workflowService: WorkflowService,
    private toastService: ToastService,
    private workflowDataService: WorkflowDataService,
  ) {
    this.project = this.workflowDataService.project!;
  }
  ngOnInit(): void {
    this.workflowService.getLanguagePairs(this.project.id).subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        this.languagePairs = res.data as ProjectLangPairModel[];
        return;
      }
      this.toastService.responseError(res);
    });
  }

  protected readonly buttonType = ButtonType;

  onClose() {
    this.visibleChange.emit(false);
  }
}
