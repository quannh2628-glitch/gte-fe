import { AfterContentInit, Component, ContentChildren, EventEmitter, Input, OnInit, Output, QueryList, TemplateRef } from '@angular/core';
import { DialogMode, DialogSize } from '@enum/dialog.enum';
import { ActBtnCancel, ActBtnSave, ActionButtonModel } from '@model/base/action-button.model';
import { LoadingService } from '@service/loading.service';
import { Observable } from 'rxjs';
import { AppTemplate } from '../../directive/app-template';

@Component({
  selector: 'app-form-layout',
  templateUrl: './form-layout.component.html',
  styleUrls: ['./form-layout.component.scss'],
})
export class FormLayoutComponent implements OnInit, AfterContentInit {
  @Input() visible = false;
  @Input() pageTitle = '';
  @Input() full = false;
  @Input() className = '';
  @Input() backLabel = 'Cancel';
  @Input() saveLabel = 'Save';
  @Input() layoutWidth: DialogSize = DialogSize.MD;
  @Input() dialogMode: DialogMode = DialogMode.White;
  @Input() isAction = true;
  @Input() actionList: ActionButtonModel[] = [
    { ...ActBtnSave, command: () => this.onSave() },
    { ...ActBtnCancel, command: () => this.onClose() },
  ];
  @Output() close = new EventEmitter();
  @Output() save = new EventEmitter();
  @Output() visibleChange = new EventEmitter<boolean>();
  @ContentChildren(AppTemplate) templates?: QueryList<any>;
  headerTemplate: TemplateRef<any> | null;
  contentTemplate: TemplateRef<any> | null;
  loading$: Observable<boolean>;

  get getFormStyle() {
    return {
      width: this.layoutWidth,
    };
  }

  constructor(private loadingService: LoadingService) {
    this.loading$ = this.loadingService.loading$;
    this.headerTemplate = null;
    this.contentTemplate = null;
  }

  ngOnInit(): void {}

  onClose() {
    this.close.emit();
  }

  onSave() {
    this.save.emit();
  }

  ngAfterContentInit(): void {
    this.templates?.forEach((item: AppTemplate) => {
      switch (item.getType()) {
        case 'header':
          this.headerTemplate = item.template;
          break;
        case 'content':
          this.contentTemplate = item.template;
          break;
      }
    });
  }
}
