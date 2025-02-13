import { CommonModule, NgTemplateOutlet } from '@angular/common';
import { NgModule } from '@angular/core';
import { MatIcon, MatIconModule } from '@angular/material/icon';
import { TableComponent } from './component/table/table.component';
import { AppTemplate } from './directive/app-template';
import { FormLayoutComponent } from './layout/form-layout/form-layout.component';
import { HeaderComponent } from './layout/header/header.component';
import { NavigationComponent } from './layout/navigation/navigation.component';
import { TableLayoutComponent } from './layout/table-layout/table-layout.component';

const components = [
  HeaderComponent,
  NavigationComponent,
  FormLayoutComponent,
  TableLayoutComponent,
  TableComponent,
  AppTemplate
];

@NgModule({
  declarations: [...components],
  imports: [CommonModule, NgTemplateOutlet, MatIconModule],
  providers: [],
  bootstrap: [],
  exports: [...components],
})
export class SharedModule {}
