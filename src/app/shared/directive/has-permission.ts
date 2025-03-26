import { Directive, Input, TemplateRef, ViewContainerRef } from '@angular/core';
import { UserModel } from '@model/base/user.model';
import { LocalStorageService } from '@service/local-storage.service';

@Directive({
  selector: '[hasPermission]',
})
export class HasPermissionDirective {
  @Input() set hasPermission(permission: string) {
    this.permission = permission;
    this.appHasPermission();
  }

  private permission: string | null = null;

  constructor(
    private templateRef: TemplateRef<any>,
    private viewContainerRef: ViewContainerRef,
    private localStorageService: LocalStorageService,
  ) {}

  appHasPermission() {
    const user = this.localStorageService.getUser() as UserModel;
    console.log(user);
    if (!user) {
      this.viewContainerRef.clear();
    }
    if (user.permissions.some((permission) => permission === this.permission)) {
      this.viewContainerRef.createEmbeddedView(this.templateRef);
    } else {
      this.viewContainerRef.clear();
    }
  }
}
