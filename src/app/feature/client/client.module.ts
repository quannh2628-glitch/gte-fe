import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { SharedModule } from '../../shared/shared.module';
import { ClientFormComponent } from './component/client-form/client-form.component';
import { ClientManageComponent } from './component/client-manage/client-manage.component';

@NgModule({
  declarations: [ClientManageComponent, ClientFormComponent],
  imports: [
    RouterModule.forChild([
      {
        path: '',
        component: ClientManageComponent,
      },
    ]),
    SharedModule
  ],
  providers: [],
  bootstrap: [],
})
export class ClientModule {}
