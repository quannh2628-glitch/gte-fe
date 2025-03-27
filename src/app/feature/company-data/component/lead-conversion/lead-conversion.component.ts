import { AfterContentInit, ChangeDetectorRef, Component, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { ButtonType } from '@enum/button.type';
import { ApiResponseModel } from '@model/base/api-response.model';
import { OptionModel } from '@model/base/option.model';
import { LeadConversionModel } from '@model/company-data/lead-conversion.model';
import { RevenueTargetModel } from '@model/company-data/revenue-target.model';
import { LeadConversionService } from '@service/lead-conversion.service';
import { ToastService } from '@service/toast.service';
import { LeadConversionTableColumns } from '../../config/lead-conversion.config';

@Component({
  selector: 'app-lead-conversion',
  templateUrl: './lead-conversion.component.html',
  styleUrl: './lead-conversion.component.scss',
})
export class LeadConversionComponent implements OnInit, AfterContentInit {
  years: OptionModel[] = [];
  selectedYear = new Date().getFullYear();
  fieldList = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
  columns = LeadConversionTableColumns;
  data: LeadConversionModel[] = [];
  @ViewChild('locked', { static: true }) lockedTemplate?: TemplateRef<any>;
  @ViewChild('jan', { static: true }) janTemplate?: TemplateRef<any>;
  @ViewChild('feb', { static: true }) febTemplate?: TemplateRef<any>;
  @ViewChild('mar', { static: true }) marTemplate?: TemplateRef<any>;
  @ViewChild('apr', { static: true }) aprTemplate?: TemplateRef<any>;
  @ViewChild('may', { static: true }) mayTemplate?: TemplateRef<any>;
  @ViewChild('jun', { static: true }) junTemplate?: TemplateRef<any>;
  @ViewChild('jul', { static: true }) julTemplate?: TemplateRef<any>;
  @ViewChild('aug', { static: true }) augTemplate?: TemplateRef<any>;
  @ViewChild('sep', { static: true }) sepTemplate?: TemplateRef<any>;
  @ViewChild('oct', { static: true }) octTemplate?: TemplateRef<any>;
  @ViewChild('nov', { static: true }) novTemplate?: TemplateRef<any>;
  @ViewChild('dec', { static: true }) decTemplate?: TemplateRef<any>;
  buttonType = ButtonType;
  constructor(
    private leadConversionService: LeadConversionService,
    private toastService: ToastService,
    private cdr: ChangeDetectorRef,
  ) {}

  onSave() {
    const body = {
      year: this.selectedYear,
      targets: [
        ...this.data.map((item: RevenueTargetModel) => ({
          type: item.type,
          userId: item.userId,
          jan: item.jan,
          feb: item.feb,
          mar: item.mar,
          apr: item.apr,
          may: item.may,
          jun: item.jun,
          jul: item.jul,
          aug: item.aug,
          sep: item.sep,
          oct: item.oct,
          nov: item.nov,
          dec: item.dec,
        })),
      ],
    };
    this.leadConversionService.save(body).subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        this.toastService.success('Save successfully');
        this.loadData();
        return;
      }
      this.toastService.error(res.message);
    });
  }

  ngOnInit(): void {
    this.loadData();
    const currentYear = new Date().getFullYear();
    for (let i = currentYear - 5; i < currentYear + 5; i++) {
      this.years.push({ value: i, label: i.toString() });
    }
  }

  loadData() {
    this.leadConversionService.list(this.selectedYear).subscribe((res: ApiResponseModel) => {
      if (res.succeeded) this.data = res.data;
    });
  }

  ngAfterContentInit(): void {
    this.columns.forEach((column) => {
      if (column.field === 'locked') {
        column.template = this.lockedTemplate;
      }
      if (column.field === 'jan') {
        column.template = this.janTemplate;
      }
      if (column.field === 'feb') {
        column.template = this.febTemplate;
      }
      if (column.field === 'mar') {
        column.template = this.marTemplate;
      }
      if (column.field === 'apr') {
        column.template = this.aprTemplate;
      }
      if (column.field === 'may') {
        column.template = this.mayTemplate;
      }
      if (column.field === 'jun') {
        column.template = this.junTemplate;
      }
      if (column.field === 'jul') {
        column.template = this.julTemplate;
      }
      if (column.field === 'aug') {
        column.template = this.augTemplate;
      }
      if (column.field === 'sep') {
        column.template = this.sepTemplate;
      }
      if (column.field === 'oct') {
        column.template = this.octTemplate;
      }
      if (column.field === 'nov') {
        column.template = this.novTemplate;
      }
      if (column.field === 'dec') {
        column.template = this.decTemplate;
      }
    });
  }
}
