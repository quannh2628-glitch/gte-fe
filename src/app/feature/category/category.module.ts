import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Button } from 'primeng/button';
import { DropdownModule } from 'primeng/dropdown';
import { SharedModule } from '../../shared/shared.module';
import { CategoryManageComponent } from './component/category-manage/category-manage.component';

@NgModule({
  declarations: [CategoryManageComponent],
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
  ],
  providers: [],
  bootstrap: [],
  exports: [],
})
export class CategoryModule {}
