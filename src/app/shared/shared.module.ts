import { NgTemplateOutlet } from '@angular/common';
import { NgModule } from '@angular/core';
import { AppTemplate } from './directive/app-template';
import { FormLayoutComponent } from './layout/form-layout/form-layout.component';
import { TableLayoutComponent } from './layout/table-layout/table-layout.component';

const components = [
  FormLayoutComponent,
  TableLayoutComponent,
  AppTemplate
];

@NgModule({
  declarations: [...components],
  imports: [NgTemplateOutlet],
  providers: [],
  bootstrap: [],
  exports: [...components],
})
export class SharedModule {}
