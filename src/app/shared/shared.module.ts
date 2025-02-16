import { CommonModule, NgTemplateOutlet } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatIcon, MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { Checkbox } from 'primeng/checkbox';
import { Dialog } from 'primeng/dialog';
import { OverlayPanelModule } from 'primeng/overlaypanel';
import { Popover } from 'primeng/popover';
import { TableModule } from 'primeng/table';
import { TableComponent } from './component/table/table.component';
import { AppTemplate } from './directive/app-template';
import { FormLayoutComponent } from './layout/form-layout/form-layout.component';
import { HeaderComponent } from './layout/header/header.component';
import { NavigationComponent } from './layout/navigation/navigation.component';
import { TableLayoutComponent } from './layout/table-layout/table-layout.component';

const components = [HeaderComponent, NavigationComponent, FormLayoutComponent, TableLayoutComponent, TableComponent, AppTemplate];

@NgModule({
  declarations: [...components],
  imports: [
    CommonModule,
    NgTemplateOutlet,
    MatIconModule,
    TableModule,
    ButtonModule,
    Checkbox,
    FormsModule,
    OverlayPanelModule,
    Dialog,
    RouterLink,
    Popover,
  ],
  providers: [],
  bootstrap: [],
  exports: [...components],
})
export class SharedModule {}
