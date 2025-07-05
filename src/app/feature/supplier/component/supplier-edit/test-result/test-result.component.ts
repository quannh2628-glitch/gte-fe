import { AfterContentInit, Component, Input, TemplateRef, ViewChild } from '@angular/core';
import { TableColumModel } from '@model/base/table-colum.model';
import { ConfirmDialogService } from '@service/confirm-dialog.service';
import { ToastService } from '@service/toast.service';
import { Observable } from 'rxjs';
import { ITableLayoutComponent } from '../../../../../shared/component/itable-layout.component';
import { DownloadHelper } from '../../../../../shared/helper/download.helper';
import { TestResultTableColumns } from '../../../config/test-result.config';
import { SupplierTableModel } from '../../../model/supplier-table.model';
import { TestResultTableModel } from '../../../model/test-result.model';
import { SupplierTestResultService } from '../../../service/supplier-test-result.service';

@Component({
  selector: 'app-test-result',
  templateUrl: './test-result.component.html',
  styleUrl: './test-result.component.scss',
  providers: [SupplierTestResultService],
})
export class TestResultComponent extends ITableLayoutComponent<TestResultTableModel> implements AfterContentInit {
  @Input() supplier!: SupplierTableModel;
  columns: TableColumModel[] = TestResultTableColumns;
  deleteConfirmMessage = '';
  deleteSuccessMessage = 'Test Result is deleted!';

  @ViewChild('lqaForm', { static: true }) lqaFormTemplate!: TemplateRef<any>;

  constructor(
    protected testResultService: SupplierTestResultService,
    protected override toastService: ToastService,
    protected override confirmService: ConfirmDialogService,
  ) {
    super(testResultService, toastService, confirmService);
  }

  override identify() {
    return this.selectedItem?.id;
  }

  override getByPage$(param: any): Observable<any> {
    const body = {
      ...param,
      supplierId: this.supplier.id,
    };
    return this.testResultService.getPage(body);
  }

  override toTableModel(item: any, index?: number): TestResultTableModel {
    return item as TestResultTableModel;
  }

  ngAfterContentInit(): void {
    this.columns.forEach((column) => {
      if (column.field == 'lqaForm') {
        column.template = this.lqaFormTemplate;
      }
    });
  }

  onAdd() {
    this.selectedItem = undefined;
    this.showForm = true;
  }

  onEdit(row: TestResultTableModel) {
    this.selectedItem = row;
    this.showForm = true;
  }

  onDownload(id: string, name: string) {
    this.testResultService.download(id).subscribe((blob: Blob) => {
      DownloadHelper.downloadFile(blob, name);
    });
  }
}
