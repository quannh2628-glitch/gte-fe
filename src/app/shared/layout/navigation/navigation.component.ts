import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { MenuItemModel } from '@model/navigation/menu-item.model';
import { NAVIGATION_MENU } from './config/navigation.config';

@Component({
  selector: 'app-navigation',
  templateUrl: './navigation.component.html',
  styleUrl: './navigation.component.scss',
})
export class NavigationComponent implements OnInit {
  navigationList: MenuItemModel[] = [...NAVIGATION_MENU];
  @Output() toggleMenu: EventEmitter<any> = new EventEmitter();
  showFull = true;
  constructor(private router: Router) {}

  ngOnInit(): void {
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
      (item.items || []).forEach((subItem) => {
        subItem.isSelect = `/${subItem.link}` === url;
      });
    });
  }

  onToggle() {
    this.showFull = !this.showFull;
    this.toggleMenu.emit();
  }
}
