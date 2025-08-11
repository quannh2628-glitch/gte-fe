import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { SharedModule } from '../../shared/shared.module';
import { PmAvailabilityManageComponent } from './component/pm-availability-manage/pm-availability-manage.component';
import { FilterDropdownResolver } from './resolver/filter-dropdown.resolver';

@NgModule({
  declarations: [PmAvailabilityManageComponent],
  imports: [
    RouterModule.forChild([
      {
        path: '',
        component: PmAvailabilityManageComponent,
        resolve: {
          filterDropdown: FilterDropdownResolver,
        },
      },
    ]),
    SharedModule,
  ],
  exports: [],
})
export class PmAvailabilityModule {}
