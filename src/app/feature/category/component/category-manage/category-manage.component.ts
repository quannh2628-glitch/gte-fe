import { Component } from '@angular/core';
import { OptionModel } from '@model/base/option.model';
import { CategoryList } from '../../config/category-management.config';

@Component({
  selector: 'app-category-manage',
  templateUrl: './category-manage.component.html',
  styleUrl: './category-manage.component.scss',
})
export class CategoryManageComponent {
  categoryList: OptionModel[] = [...CategoryList];
}
