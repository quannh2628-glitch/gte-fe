import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Button } from 'primeng/button';
import { SharedModule } from '../../shared/shared.module';
import { CategoryManageComponent } from './component/category-manage/category-manage.component';

@NgModule({
  declarations: [CategoryManageComponent],
  imports: [RouterModule.forChild([{ path: '', component: CategoryManageComponent }]), SharedModule, Button],
  providers: [],
  bootstrap: [],
  exports: [],
})
export class CategoryModule {}
