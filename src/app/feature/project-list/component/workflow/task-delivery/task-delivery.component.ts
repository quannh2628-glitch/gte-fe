import { Component, Input } from '@angular/core';
import { ProjectTableModel } from '../../../model/project-table.model';
import { ProjectLangPairModel, TaskTableModel } from '../../../model/workflow.model';

@Component({
  selector: 'app-task-delivery',
  templateUrl: './task-delivery.component.html',
  styleUrl: './task-delivery.component.scss',
})
export class TaskDeliveryComponent {
  @Input() project?: ProjectTableModel;
  @Input() langPair?: ProjectLangPairModel;
  @Input() task!: TaskTableModel;
}
