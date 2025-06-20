import { AfterContentInit, ChangeDetectorRef, Component, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { ButtonType } from '@enum/button.type';
import { ApiResponseModel } from '@model/base/api-response.model';
import { OptionModel } from '@model/base/option.model';
import { RevenueTargetModel } from '@model/company-data/revenue-target.model';
import { RevenueTargetService } from '@service/revenue-target.service';
import { ToastService } from '@service/toast.service';
import * as _ from 'lodash';
import { NumberHelper } from '../../../../shared/helper/number.helper';
import { RevenueTargetTableColumns } from '../../config/revenue-target.config';

@Component({
  selector: 'app-revenue-target',
  templateUrl: './revenue-target.component.html',
  styleUrl: './revenue-target.component.scss',
})
export class RevenueTargetComponent implements OnInit, AfterContentInit {
  columns = [...RevenueTargetTableColumns];
  data: RevenueTargetModel[] = [];
  originData: RevenueTargetModel[] = [];
  fieldList = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
  years: OptionModel[] = [];
  selectedYear = new Date().getFullYear();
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
  @ViewChild('total', { static: true }) totalTemplate?: TemplateRef<any>;
  buttonType = ButtonType;

  constructor(
    private revenueTargetService: RevenueTargetService,
    private toastService: ToastService,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.loadData();
    const currentYear = new Date().getFullYear();
    for (let i = currentYear - 5; i < currentYear + 5; i++) {
      this.years.push({ value: i, label: i.toString() });
    }
  }

  loadData() {
    this.revenueTargetService.list(this.selectedYear).subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        this.originData = _.cloneDeep(res.data);
        const target = {
          ...this.originData.find((item: any) => item.type === 4),
          index: null,
        };
        const actual = this.originData.filter((item: any) => item.type !== 4);
        this.data = [target, ...actual].map((item: any) => ({ ...item, locked: true }));
      }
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
      if (column.field === 'total') {
        column.template = this.totalTemplate;
      }
    });
  }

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
    this.revenueTargetService.save(body).subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        this.toastService.success('Revenue Target is updated!');
        this.loadData();
        return;
      }
      this.toastService.responseError(res);
    });
  }

  onToggleLock(row: any, event: any) {
    if (event.checked) {
      return;
    }
    const unLock = this.data.filter((item: RevenueTargetModel) => !item.locked);
    if (unLock.length > 2) {
      setTimeout(() => (row.locked = true), 0);
      this.toastService.error('Unlock MAXIMUM 2 rows for automatic calculation!');
    }
  }

  onEditable(row: any, field: string, event: any) {
    row[field] = NumberHelper.textToNumber(event.target.value);
    this.calcTotal(row);
    const existed = this.data.find((item: RevenueTargetModel) => item.index !== row.index && item.type !== 4 && !item.locked) as any;
    if (!existed) {
      return;
    }
    const target = this.getTarget()! as any;
    existed[field] =
      target[field] -
      this.data.reduce((acc: number, item: any) => {
        if (item.type !== 4) {
          acc += item[field];
        }
        return acc;
      }, 0);
    this.calcTotal(existed);
  }

  calcTotal(row: any) {
    row.total = this.fieldList.reduce((acc: number, field: string) => {
      acc += row[field];
      return acc;
    }, 0);
  }

  calcTarget() {
    const target = this.getTarget()! as any;
    const fieldList = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
    fieldList.forEach((field) => {
      target[field] = this.data.reduce((acc: number, item: any) => {
        if (item.type !== 4) {
          acc += item[field];
        }
        return acc;
      }, 0);
    });
    this.data.forEach((item: any) => {});
  }

  getTarget() {
    return this.data.find((item: any) => item.type === 4);
  }

  onChangeYear() {
    this.loadData();
  }

  get totalByMonth() {
    const result: any = {};
    this.data
      .filter((item: RevenueTargetModel) => item.type !== 4)
      .forEach((item: any) => {
        result['jan'] = (result['jan'] || 0) + item.jan;
        result['feb'] = (result['feb'] || 0) + item.feb;
        result['mar'] = (result['mar'] || 0) + item.mar;
        result['apr'] = (result['apr'] || 0) + item.apr;
        result['may'] = (result['may'] || 0) + item.may;
        result['jun'] = (result['jun'] || 0) + item.jun;
        result['jul'] = (result['jul'] || 0) + item.jul;
        result['aug'] = (result['aug'] || 0) + item.aug;
        result['sep'] = (result['sep'] || 0) + item.sep;
        result['oct'] = (result['oct'] || 0) + item.oct;
        result['nov'] = (result['nov'] || 0) + item.nov;
        result['dec'] = (result['dec'] || 0) + item.dec;
      });
    result['total'] =
      (result['jan'] || 0) +
      (result['feb'] || 0) +
      (result['mar'] || 0) +
      (result['apr'] || 0) +
      (result['may'] || 0) +
      (result['jun'] || 0) +
      (result['jul'] || 0) +
      (result['aug'] || 0) +
      (result['sep'] || 0) +
      (result['oct'] || 0) +
      (result['nov'] || 0) +
      (result['dec'] || 0);
    return result;
  }
}
