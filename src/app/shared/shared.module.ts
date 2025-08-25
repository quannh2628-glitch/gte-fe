import { CommonModule, NgTemplateOutlet } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { CKEditorModule } from 'ckeditor4-angular';
import { NgxDaterangepickerMd } from 'ngx-daterangepicker-material';
import { AutoCompleteModule } from 'primeng/autocomplete';
import { ButtonModule } from 'primeng/button';
import { CalendarModule } from 'primeng/calendar';
import { CheckboxModule } from 'primeng/checkbox';
import { DatePickerModule } from 'primeng/datepicker';
import { DialogModule } from 'primeng/dialog';
import { DragDropModule } from 'primeng/dragdrop';
import { DropdownModule } from 'primeng/dropdown';
import { EditorModule } from 'primeng/editor';
import { FileUpload, FileUploadModule } from 'primeng/fileupload';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { InputNumberModule } from 'primeng/inputnumber';
import { InputTextModule } from 'primeng/inputtext';
import { ListboxModule } from 'primeng/listbox';
import { MultiSelectModule } from 'primeng/multiselect';
import { OverlayPanelModule } from 'primeng/overlaypanel';
import { PopoverModule } from 'primeng/popover';
import { RatingModule } from 'primeng/rating';
import { SelectModule } from 'primeng/select';
import { TableModule } from 'primeng/table';
import { TabsModule } from 'primeng/tabs';
import { TextareaModule } from 'primeng/textarea';
import { ToggleSwitchModule } from 'primeng/toggleswitch';
import { TooltipModule } from 'primeng/tooltip';
import { AvailabilityStatusFormComponent } from './component/availability-status-form/availability-status-form.component';
import { ButtonComponent } from './component/button/button.component';
import { ConfirmDeleteComponent } from './component/confirm-delete/confirm-delete.component';
import { ConfirmDialogComponent } from './component/confirm-dialog/confirm-dialog.component';
import { FileMultipleUploadComponent } from './component/file-multiple-upload/file-multiple-upload.component';
import { FileUploadComponent } from './component/file-upload/file-upload.component';
import { FilterContainsComponent } from './component/filter-contains/filter-contains.component';
import { FilterDropdownComponent } from './component/filter-dropdown/filter-dropdown.component';
import { FilterFromToComponent } from './component/filter-from-to/filter-from-to.component';
import { IconComponent } from './component/icon/icon.component';
import { LoadingSpinnerComponent } from './component/loading-spinner/loading-spinner.component';
import { QuickSearchComponent } from './component/quick-search/quick-search.component';
import { RatingComponent } from './component/rating/rating.component';
import { SearchInputComponent } from './component/search-input/search-input.component';
import { TableComponent } from './component/table/table.component';
import { TagInputComponent } from './component/tag-input/tag-input.component';
import { AppTemplate } from './directive/app-template';
import { HasPermissionDirective } from './directive/has-permission';
import { OnlyNumberDirective } from './directive/only-number.directive';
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
  FilterFromToComponent,
  AppTemplate,
  HasPermissionDirective,
  TagInputComponent,
  IconComponent,
  ButtonComponent,
  SearchInputComponent,
  ConfirmDeleteComponent,
  ConfirmDialogComponent,
  FileUploadComponent,
  OnlyNumberDirective,
  QuickSearchComponent,
  RatingComponent,
  FileMultipleUploadComponent,
  AvailabilityStatusFormComponent,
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
  CalendarModule,
  RatingModule,
  AutoCompleteModule,
  MultiSelectModule,
  ListboxModule,
  TooltipModule,
  SelectModule,
  FileUploadModule,
  ToggleSwitchModule,
];

@NgModule({
  declarations: [...components],
  imports: [
    CommonModule,
    NgTemplateOutlet,
    FormsModule,
    OverlayPanelModule,
    RouterLink,
    ReactiveFormsModule,
    DragDropModule,
    ...primengModules,
    CKEditorModule,
    NgxDaterangepickerMd.forRoot(),
    FileUpload,
  ],
  providers: [],
  bootstrap: [],
  exports: [CommonModule, FormsModule, ReactiveFormsModule, ...components, ...primengModules, CKEditorModule],
})
export class SharedModule {}
