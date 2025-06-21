import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { DropdownItemResolver } from '@service/client/dropdown-item.resolver';
import { CKEditorModule } from 'ckeditor4-angular';
import { SharedModule } from '../../shared/shared.module';
import { BusinessCatDiscountRateComponent } from './component/client-business-form/business-cat-discount-rate/business-cat-discount-rate.component';
import { BusinessContactListComponent } from './component/client-business-form/business-contact-list/business-contact-list.component';
import { BusinessEndClientPriceComponent } from './component/client-business-form/business-end-client-price/business-end-client-price.component';
import { BusinessKpiComponent } from './component/client-business-form/business-kpi/business-kpi.component';
import { BusinessLogComponent } from './component/client-business-form/business-log/business-log.component';
import { BusinessPortalSystemComponent } from './component/client-business-form/business-portal-system/business-portal-system.component';
import { BusinessReportComponent } from './component/client-business-form/business-report/business-report.component';
import { CatDiscountRateComponent } from './component/client-business-form/cat-discount-rate/cat-discount-rate.component';
import { ClientBusinessFormComponent } from './component/client-business-form/client-business-form.component';
import { ProductLinePriceFormComponent } from './component/client-business-form/product-line-price-form/product-line-price-form.component';
import { ClientFormComponent } from './component/client-form/client-form.component';
import { ClientGeneralDialogComponent } from './component/client-general-dialog/client-general-dialog.component';
import { ClientGeneralFormComponent } from './component/client-general-form/client-general-form.component';
import { ClientInvoicingFormComponent } from './component/client-invoicing-form/client-invoicing-form.component';
import { InvoicingHistoryComponent } from './component/client-invoicing-form/invoicing-history/invoicing-history.component';
import { InvoicingLegalInfoComponent } from './component/client-invoicing-form/invoicing-legal-info/invoicing-legal-info.component';
import { InvoicingLogComponent } from './component/client-invoicing-form/invoicing-log/invoicing-log.component';
import { InvoicingPortalSystemComponent } from './component/client-invoicing-form/invoicing-portal-system/invoicing-portal-system.component';
import { InvoicingRatingFormComponent } from './component/client-invoicing-form/invoicing-rating-form/invoicing-rating-form.component';
import { LegalInfoFormComponent } from './component/client-invoicing-form/legal-info-form/legal-info-form.component';
import { ClientManageComponent } from './component/client-manage/client-manage.component';
import { ClientProductionFormComponent } from './component/client-production-form/client-production-form.component';
import { ProductionHistoryComponent } from './component/client-production-form/production-history/production-history.component';
import { ProductionPortalSystemComponent } from './component/client-production-form/production-portal-system/production-portal-system.component';
import { ProductionResourceFormComponent } from './component/client-production-form/production-resource-form/production-resource-form.component';
import { ProductionResourceComponent } from './component/client-production-form/production-resource/production-resource.component';
import { PortalSystemFormComponent } from './component/portal-system-form/portal-system-form.component';

@NgModule({
  declarations: [
    ClientManageComponent,
    ClientGeneralFormComponent,
    ClientBusinessFormComponent,
    BusinessPortalSystemComponent,
    BusinessCatDiscountRateComponent,
    BusinessEndClientPriceComponent,
    BusinessReportComponent,
    BusinessKpiComponent,
    BusinessLogComponent,
    BusinessContactListComponent,
    ClientProductionFormComponent,
    ProductionPortalSystemComponent,
    ProductionResourceComponent,
    ClientInvoicingFormComponent,
    InvoicingRatingFormComponent,
    InvoicingLogComponent,
    InvoicingLegalInfoComponent,
    InvoicingPortalSystemComponent,
    PortalSystemFormComponent,
    CatDiscountRateComponent,
    ProductLinePriceFormComponent,
    ProductionResourceFormComponent,
    InvoicingHistoryComponent,
    LegalInfoFormComponent,
    ProductionHistoryComponent,
    ClientFormComponent,
    ClientGeneralDialogComponent,
  ],
  imports: [
    RouterModule.forChild([
      {
        path: '',
        component: ClientManageComponent,
        resolve: {
          dropdownItems: DropdownItemResolver,
        },
      },
    ]),
    SharedModule,
  ],
  providers: [],
  bootstrap: [],
})
export class ClientModule {}
