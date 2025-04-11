import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { SharedModule } from '../../shared/shared.module';
import { CategoryFormComponent } from './component/category-form/category-form.component';
import { CategoryManageComponent } from './component/category-manage/category-manage.component';
import { CategoryTypeResolver } from './helper/category-type.resolver';

@NgModule({
  declarations: [CategoryManageComponent, CategoryFormComponent],
  imports: [
    RouterModule.forChild([
      {
        path: '',
        component: CategoryManageComponent,
        resolve: {
          categoryTypeList: CategoryTypeResolver,
        },
      },
    ]),
    SharedModule,
  ],
  providers: [],
  bootstrap: [],
  exports: [],
})
export class CategoryModule {}
