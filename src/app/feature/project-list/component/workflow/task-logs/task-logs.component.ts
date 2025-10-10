import { Component, Input } from '@angular/core';
import { ProjectTableModel } from '../../../model/project-table.model';
import { ProjectLangPairModel, TaskTableModel } from '../../../model/workflow.model';

@Component({
  selector: 'app-task-logs',
  templateUrl: './task-logs.component.html',
  styleUrl: './task-logs.component.scss',
})
export class TaskLogsComponent {
  @Input() project?: ProjectTableModel;
  @Input() langPair?: ProjectLangPairModel;
  @Input() task!: TaskTableModel;
}
