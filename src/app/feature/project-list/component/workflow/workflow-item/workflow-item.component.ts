import { Component } from '@angular/core';
import { ButtonType } from '@enum/button.type';
import { TableMode } from '@enum/table.enum';
import { WorkflowTableColumns } from '../../../config/workflow.config';
import { WorkflowTableModel } from '../../../model/workflow.model';

@Component({
  selector: 'app-workflow-item',
  templateUrl: './workflow-item.component.html',
  styleUrl: './workflow-item.component.scss',
})
export class WorkflowItemComponent {
  showTable = true;
  buttonType = ButtonType;
  tableMode = TableMode;
  columns = WorkflowTableColumns;
  data: WorkflowTableModel[] = [];
  pageSize = 10;
  first = 0;
  totalRecords = 0;
  showNewTask = false;
  showNewWorkflow = false;
  showDuplicate = false;
  onAddWorkflow() {
    this.showNewWorkflow = true;
  }

  onAddTask() {
    this.showNewTask = true;
  }

  onDuplicateLP() {}
}
