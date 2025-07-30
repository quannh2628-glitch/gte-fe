import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { SharedModule } from '../../shared/shared.module';
import { AssignRequestComponent } from './component/assign-request/assign-request.component';
import { CancelRequestComponent } from './component/cancel-request/cancel-request.component';
import { ClaimRequestComponent } from './component/claim-request/claim-request.component';
import { CompleteRequestComponent } from './component/complete-request/complete-request.component';
import { RequestFormComponent } from './component/request-form/request-form.component';
import { RequestResultFormComponent } from './component/request-result-form/request-result-form.component';
import { RequestResultComponent } from './component/request-result/request-result.component';
import { ResourceRequestManageComponent } from './component/resource-request-manage/resource-request-manage.component';
import { CreateDropdownResolver } from './resolver/create-dropdown.resolver';
import { FilterDropdownResolver } from './resolver/filter-dropdown.resolver';
import { ResultDropdownResolver } from './resolver/result-dropdown.resolver';

@NgModule({
  imports: [
    RouterModule.forChild([
      {
        path: '',
        component: ResourceRequestManageComponent,
        resolve: {
          filterDropdown: FilterDropdownResolver,
          createDropdown: CreateDropdownResolver,
          resultDropdown: ResultDropdownResolver,
        },
      },
    ]),
    SharedModule,
  ],
  declarations: [
    ResourceRequestManageComponent,
    RequestFormComponent,
    ClaimRequestComponent,
    AssignRequestComponent,
    CancelRequestComponent,
    RequestResultComponent,
    RequestResultFormComponent,
    CompleteRequestComponent,
  ],
})
export class ResourceRequestModule {}
