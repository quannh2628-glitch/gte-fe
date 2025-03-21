import { CommonModule, NgTemplateOutlet } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatIcon, MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { BaseComponent } from 'primeng/basecomponent';
import { ButtonIcon, ButtonModule } from 'primeng/button';
import { Checkbox, CheckboxModule } from 'primeng/checkbox';
import { DatePickerModule } from 'primeng/datepicker';
import { Dialog, DialogModule } from 'primeng/dialog';
import { DropdownModule } from 'primeng/dropdown';
import { Editor, EditorModule } from 'primeng/editor';
import { IconField, IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { InputNumberModule } from 'primeng/inputnumber';
import { InputText, InputTextModule } from 'primeng/inputtext';
import { OverlayPanelModule } from 'primeng/overlaypanel';
import { Popover, PopoverModule } from 'primeng/popover';
import { TableModule } from 'primeng/table';
import { TabsModule } from 'primeng/tabs';
import { Textarea, TextareaModule } from 'primeng/textarea';
import { FilterContainsComponent } from './component/filter-contains/filter-contains.component';
import { FilterDropdownComponent } from './component/filter-dropdown/filter-dropdown.component';
import { LoadingSpinnerComponent } from './component/loading-spinner/loading-spinner.component';
import { TableComponent } from './component/table/table.component';
import { TagInputComponent } from './component/tag-input/tag-input.component';
import { AppTemplate } from './directive/app-template';
import { HasPermissionDirective } from './directive/has-permission';
import { FormLayoutComponent } from './layout/form-layout/form-layout.component';
import { HeaderComponent } from './layout/header/header.component';
import { ProfileComponent } from './layout/header/profile/profile.component';
import { NavigationComponent } from './layout/navigation/navigation.component';
import { TableLayoutComponent } from './layout/table-layout/table-layout.component';

const components = [
  HeaderComponent,
  ProfileComponent,
  NavigationComponent,
  FormLayoutComponent,
  TableLayoutComponent,
  TableComponent,
  LoadingSpinnerComponent,
  FilterDropdownComponent,
  FilterContainsComponent,
  AppTemplate,
  HasPermissionDirective,
  TagInputComponent
];

const primengModules = [
  TableModule,
  ButtonModule,
  CheckboxModule,
  DialogModule,
  PopoverModule,
  InputTextModule,
  InputNumberModule,
  DatePickerModule,
  TextareaModule,
  EditorModule,
  DropdownModule,
  InputIconModule,
  IconFieldModule,
  TabsModule,
];
@NgModule({
  declarations: [...components],
  imports: [
    CommonModule,
    NgTemplateOutlet,
    MatIconModule,
    FormsModule,
    OverlayPanelModule,
    RouterLink,
    ReactiveFormsModule,
    ...primengModules,
  ],
  providers: [],
  bootstrap: [],
  exports: [CommonModule, FormsModule, ReactiveFormsModule, ...components, ...primengModules],
})
export class SharedModule {}
