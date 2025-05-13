import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { SharedModule } from '../../shared/shared.module';
import { ResourceRequestManageComponent } from './component/resource-request-manage/resource-request-manage.component';

@NgModule({
  imports: [RouterModule.forChild([{ path: '', component: ResourceRequestManageComponent }]), SharedModule],
  declarations: [ResourceRequestManageComponent],
})
export class ResourceRequestModule {}
