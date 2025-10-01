import { Component, Input, OnInit } from '@angular/core';
import { ApiResponseModel } from '@model/base/api-response.model';
import { ToastService } from '@service/toast.service';
import { ProjectTableModel } from '../../model/project-table.model';
import { ProjectLangPairModel } from '../../model/workflow.model';
import { WorkflowService } from '../../service/workflow.service';

@Component({
  selector: 'app-workflow',
  templateUrl: './workflow.component.html',
  styleUrl: './workflow.component.scss',
})
export class WorkflowComponent implements OnInit {
  @Input() project!: ProjectTableModel;
  languagePairs: ProjectLangPairModel[] = [];
  constructor(
    private workflowService: WorkflowService,
    private toastService: ToastService,
  ) {}
  ngOnInit(): void {
    this.workflowService.getLanguagePairs(this.project.id).subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        this.languagePairs = res.data as ProjectLangPairModel[];
        return;
      }
      this.toastService.responseError(res);
    });
  }
}
