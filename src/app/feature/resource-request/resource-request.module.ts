import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { SharedModule } from '../../shared/shared.module';
import { RequestFormComponent } from './component/request-form/request-form.component';
import { ResourceRequestManageComponent } from './component/resource-request-manage/resource-request-manage.component';

@NgModule({
  imports: [RouterModule.forChild([{ path: '', component: ResourceRequestManageComponent }]), SharedModule],
  declarations: [ResourceRequestManageComponent, RequestFormComponent],
})
export class ResourceRequestModule {}
