import { NgIf } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { Button } from 'primeng/button';
import { DropdownModule } from 'primeng/dropdown';
import { InputText } from 'primeng/inputtext';
import { Textarea } from 'primeng/textarea';
import { SharedModule } from '../../shared/shared.module';
import { CategoryFormComponent } from './component/category-form/category-form.component';
import { CategoryManageComponent } from './component/category-manage/category-manage.component';

@NgModule({
  declarations: [CategoryManageComponent, CategoryFormComponent],
  imports: [
    RouterModule.forChild([
      {
        path: '',
        component: CategoryManageComponent,
      },
    ]),
    SharedModule,
    Button,
    DropdownModule,
    ReactiveFormsModule,
    InputText,
    Textarea,
    NgIf,
    FormsModule,
  ],
  providers: [],
  bootstrap: [],
  exports: [],
})
export class CategoryModule {}
