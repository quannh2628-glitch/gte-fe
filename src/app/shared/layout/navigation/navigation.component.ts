import { Component, inject, OnInit } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { MenuItemModel } from '@model/navigation/menu-item.model';
import { AppState } from '../../state/app.state';
import { NAVIGATION_MENU } from './config/navigation.config';

@Component({
  selector: 'app-navigation',
  templateUrl: './navigation.component.html',
  styleUrl: './navigation.component.scss',
})
export class NavigationComponent implements OnInit {
  appState = inject(AppState);
  navigationList: MenuItemModel[] = [...NAVIGATION_MENU];
  showFull = true;

  constructor(private router: Router) {}

  ngOnInit(): void {
    const profile = this.appState.profile();
    if (!profile) {
      this.navigationList = [];
    }
    const permissions = profile?.permissions || [];
    const roles = profile?.roles || [];
    this.navigationList.forEach((item) => {
      item.hasPermission = item.permission.some((i: string) => permissions.includes(i));
      if (item.hasPermission && item.roles) {
        item.hasPermission = item.roles?.some((i: string) => roles.includes(i));
      }
      item.items?.forEach((child: MenuItemModel) => {
        child.hasPermission = child.permission.some((i: string) => permissions.includes(i));
        if (item.hasPermission && item.roles) {
          item.hasPermission = item.roles?.some((i: string) => roles.includes(i));
        }
      });
    });
    const url = this.router.url;
    this.highlightMenu(url);
    this.router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        this.highlightMenu(event.url);
      }
    });
  }

  highlightMenu(url: string) {
    this.navigationList.forEach((item) => {
      let selecting = false;
      (item.items || []).forEach((subItem) => {
        subItem.isSelect = `/${subItem.link}` === url;
        if (subItem.isSelect) {
          selecting = true;
          item.isOpen = true;
        }
      });
      item.isSelect = selecting;
    });
  }

  onToggle() {
    this.showFull = !this.showFull;
    this.appState.toggleNav();
  }

  onOpenMenu(menu: MenuItemModel) {
    menu.isOpen = !menu.isOpen;
    this.navigationList.forEach((item) => {
      if (item.label !== menu.label) {
        item.isOpen = false;
      }
    });
  }

  onOpenNewTab(menu: MenuItemModel, event: any) {
    event.preventDefault();
    const selectedItem = (menu.items || []).find((i: MenuItemModel) => i.hasPermission);
    if (selectedItem) {
      window.open(`${location.origin}/${selectedItem.link}`, '_blank');
    }
  }
}
