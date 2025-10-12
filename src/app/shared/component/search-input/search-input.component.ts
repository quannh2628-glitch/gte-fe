import { Component, EventEmitter, Input, OnDestroy, OnInit, Output } from '@angular/core';
import { BehaviorSubject, debounceTime, skip } from 'rxjs';

@Component({
  selector: 'app-search-input',
  templateUrl: './search-input.component.html',
  styleUrl: './search-input.component.scss',
})
export class SearchInputComponent implements OnInit, OnDestroy {
  @Input() enterToSearch = true;
  @Output() onSearch = new EventEmitter();
  @Input() placeholder = 'Keyword';
  keyword = '';
  debounceDelay$ = new BehaviorSubject<string>('');

  onKeywordChange() {
    this.debounceDelay$.next(this.keyword);
  }

  ngOnInit(): void {
    this.debounceDelay$.pipe(debounceTime(1000), skip(1)).subscribe((keyword) => {
      this.onSearch.emit(keyword);
    });
  }

  onClear() {
    this.keyword = '';
    this.onSearch.emit(this.keyword);
  }

  ngOnDestroy(): void {
    this.debounceDelay$.unsubscribe();
  }
}
