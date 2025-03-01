import { Component } from '@angular/core';
import { WorkflowTemplateModel } from '@model/task/workflow-template.model';
import { WorkflowTemplateService } from '@service/workflow-template.service';
import { WorkflowTemplateTableColumns } from '../../config/workflow-template.config';

@Component({
  selector: 'app-workflow-template',
  templateUrl: './workflow-template.component.html',
  styleUrl: './workflow-template.component.scss'
})
export class WorkflowTemplateComponent {
  columns = [...WorkflowTemplateTableColumns]
  data: WorkflowTemplateModel[] = [];
  selectedRow?: WorkflowTemplateModel;
  showWorkflowForm: boolean = false;
  constructor(private workflowTemplateService: WorkflowTemplateService) {
  }
  onAdd() {
    this.selectedRow = undefined;
    this.showWorkflowForm = true;
  }

  onEdit() {

  }

  onDelete() {

  }
}
