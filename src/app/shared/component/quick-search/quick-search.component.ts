import {
  AfterContentInit,
  ChangeDetectorRef,
  Component,
  ContentChildren,
  EventEmitter,
  Input,
  OnChanges,
  Output,
  QueryList,
  SimpleChanges,
  TemplateRef,
} from '@angular/core';
import { AutoCompleteCompleteEvent } from 'primeng/autocomplete';
import { AppTemplate } from '../../directive/app-template';

@Component({
  selector: 'app-quick-search',
  templateUrl: './quick-search.component.html',
  styleUrl: './quick-search.component.scss',
})
export class QuickSearchComponent implements OnChanges, AfterContentInit {
  optionTemplate: TemplateRef<any> | null;
  @Input() selectedQuickItem: any;
  @Input() quickSearchList: any[] = [];
  @Input() numOfChar = 2;
  @Input() placeholder = 'Enter Name, short name or ID';
  @Input() optLabel = 'fullName';
  @Input() disableQuickSearch = false;
  @Output() selectedQuickItemChange = new EventEmitter<any>();
  @Output() search = new EventEmitter<any>();
  isQuickSearching = false;
  @ContentChildren(AppTemplate) templateList?: QueryList<AppTemplate>;

  constructor(private cdr: ChangeDetectorRef) {
    this.optionTemplate = null;
  }

  ngOnChanges(changes: SimpleChanges): void {
    const { quickSearchList } = changes;
    this.cdr.detectChanges();
  }

  ngAfterContentInit(): void {
    (this.templateList || []).forEach((item: AppTemplate) => {
      if (item.getType() === 'option') {
        this.optionTemplate = item.template;
      }
    });
  }

  onQuickSearchChange() {
    this.isQuickSearching = false;
    this.selectedQuickItemChange.emit(this.selectedQuickItem);
  }

  onSearch(event: AutoCompleteCompleteEvent) {
    this.isQuickSearching = true;
    if (!event.query || event.query.length < this.numOfChar) {
      return;
    }
    this.search.emit(event);
  }

  onClear() {
    this.isQuickSearching = false;
    this.selectedQuickItemChange.emit(null);
  }
}
