import { AfterContentInit, Component, EventEmitter, Input, OnChanges, Output, SimpleChanges, TemplateRef, ViewChild } from '@angular/core';
import { DialogSize } from '@enum/dialog.size';
import { ApiResponseModel } from '@model/base/api-response.model';
import { TaskTypeService } from '@service/task-type.service';
import { ToastService } from '@service/toast.service';
import { TaskConversionTableColumns } from '../../config/task-conversion.config';
import { TaskConversionModel } from '../../model/task-conversion.model';

@Component({
  selector: 'app-task-conversion',
  templateUrl: './task-conversion.component.html',
  styleUrl: './task-conversion.component.scss',
})
export class TaskConversionComponent implements OnChanges, AfterContentInit {
  @Input() visible = false;
  @Input() item?: any;
  @Output() visibleChange = new EventEmitter();
  @Output() reload = new EventEmitter();
  dialogSize = DialogSize;
  columns = [...TaskConversionTableColumns];
  data: TaskConversionModel[] = [];

  @ViewChild('rate', { static: true }) rate?: TemplateRef<any>;
  @ViewChild('description', { static: true }) description?: TemplateRef<any>;

  constructor(
    private toastService: ToastService,
    private taskTypeService: TaskTypeService,
  ) {}

  ngAfterContentInit(): void {
    this.columns.forEach((column) => {
      if (column.field == 'conversionRate') {
        column.template = this.rate;
      }
      if (column.field == 'description') {
        column.template = this.description;
      }
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    const { item } = changes;
    if (item && item.currentValue) {
      this.taskTypeService.getExchangeRateList(this.item.id).subscribe((res: ApiResponseModel) => {
        if (res.succeeded) {
          this.data = res.data;
          return;
        }
        this.toastService.error(res.message);
      });
    }
  }

  onClose() {
    this.visibleChange.emit(false);
  }

  onSave() {
    if (this.data.find((item: TaskConversionModel) => isNaN(item.conversionRate) || item.conversionRate == 0 || item.conversionRate < 0)) {
      this.toastService.error('Input data must be greater than 0!');
      return;
    }
    const body = {
      taskTypeId: this.item.id,
      units: this.data.map((item: TaskConversionModel) => ({
        priceUnitId: item.priceUnitId,
        conversionRate: item.conversionRate,
        description: item.description,
      })),
    };
    this.taskTypeService.saveExchangeRate(body).subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        this.toastService.success('Conversion Table is updated!');
        this.visibleChange.emit(false);
        return;
      }
      this.toastService.error(res.message);
    });
  }
}
