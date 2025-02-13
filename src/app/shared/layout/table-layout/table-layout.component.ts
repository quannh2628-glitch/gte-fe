import { AfterContentInit, Component, ContentChildren, Input, QueryList, TemplateRef } from '@angular/core';
import { AppTemplate } from '../../directive/app-template';

@Component({
  selector: 'app-table-layout',
  templateUrl: './table-layout.component.html',
  styleUrl: './table-layout.component.scss',
})
export class TableLayoutComponent implements AfterContentInit {
  @Input() tableName = '';
  headerLeftTemplate: TemplateRef<any> | null;
  headerRightTemplate: TemplateRef<any> | null;
  contentTemplate: TemplateRef<any> | null;
  @ContentChildren(AppTemplate) templates?: QueryList<any>;

  constructor() {
    this.headerLeftTemplate = null;
    this.headerRightTemplate = null;
    this.contentTemplate = null;
  }

  ngAfterContentInit(): void {
    this.templates?.forEach((item: AppTemplate) => {
      switch (item.getType()) {
        case 'header_left':
          this.headerLeftTemplate = item.template;
          break;
        case 'header_right':
          this.headerRightTemplate = item.template;
          break;
        case 'content':
          this.contentTemplate = item.template;
      }
    });
  }
}
