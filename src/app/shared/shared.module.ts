import { NgModule } from '@angular/core';
import { FormLayoutComponent } from './layout/form-layout/form-layout.component';
import { TableLayoutComponent } from './layout/table-layout/table-layout.component';

const components = [FormLayoutComponent, TableLayoutComponent];

@NgModule({
  declarations: [...components],
  imports: [],
  providers: [],
  bootstrap: [],
  exports: [...components],
})
export class SharedModule {}
