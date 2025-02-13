import { Component } from '@angular/core';
import { MenuItemModel } from '@model/navigation/menu-item.model';
import { NAVIGATION_MENU } from './config/navigation.config';

@Component({
  selector: 'app-navigation',
  templateUrl: './navigation.component.html',
  styleUrl: './navigation.component.scss',
})
export class NavigationComponent {
  navigationList: MenuItemModel[] = [...NAVIGATION_MENU];
}
