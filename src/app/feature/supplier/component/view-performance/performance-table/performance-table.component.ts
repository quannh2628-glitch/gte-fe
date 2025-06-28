import { AfterContentInit, Component, ContentChildren, Input, QueryList, TemplateRef } from '@angular/core';
import { AppTemplate } from '../../../../../shared/directive/app-template';

@Component({
  selector: 'app-performance-table',
  templateUrl: './performance-table.component.html',
  styleUrl: './performance-table.component.scss',
})
export class PerformanceTableComponent implements AfterContentInit {
  @Input() title: string = '';
  @Input() description: string = '';
  @Input() score = '';
  @Input() extraDescription: string = '';
  @Input() extraScore = '';
  tableTemplate: TemplateRef<any> | null;
  showTable: boolean = false;
  @ContentChildren(AppTemplate) templates?: QueryList<any>;

  constructor() {
    this.tableTemplate = null;
  }

  ngAfterContentInit(): void {
    this.templates?.forEach((item: AppTemplate) => {
      if (item.getType() == 'table') {
        this.tableTemplate = item.template;
      }
    });
  }

  onToggleTable() {
    this.showTable = !this.showTable;
  }
}
