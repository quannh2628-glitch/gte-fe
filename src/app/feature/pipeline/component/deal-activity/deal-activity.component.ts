import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges } from '@angular/core';
import { DialogSize } from '@enum/dialog.size';
import { ActBtnCancel, ActionButtonModel } from '@model/base/action-button.model';
import { ApiResponseModel } from '@model/base/api-response.model';
import { OptionModel } from '@model/base/option.model';
import { DealCardModel } from '@model/pipeline/deal-card.model';
import { PipelineService } from '@service/pipeline.service';
import { ToastService } from '@service/toast.service';
import * as _ from 'lodash';
import { DatetimeHelper } from '../../../../shared/helper/datetime.helper';
import { ActivityMessageModel } from '../../model/activity-message.model';

@Component({
  selector: 'app-deal-activity',
  templateUrl: './deal-activity.component.html',
  styleUrl: './deal-activity.component.scss',
})
export class DealActivityComponent implements OnChanges, OnInit {
  @Input() visible = false;
  @Input() item?: DealCardModel;
  @Output() visibleChange = new EventEmitter<boolean>();
  @Output() reload = new EventEmitter<boolean>();
  messageList: ActivityMessageModel[] = [];
  tagableUser: OptionModel[] = [];
  actionList: ActionButtonModel[] = [{ ...ActBtnCancel, command: () => this.onClose() }];

  constructor(
    private toastService: ToastService,
    private pipelineService: PipelineService,
  ) {}

  onClose() {
    this.visibleChange.emit(false);
  }

  onSave() {}

  ngOnInit(): void {}

  ngOnChanges(changes: SimpleChanges): void {
    const { item } = changes;
    if (item && item.currentValue) {
      this.getData();
    }
  }

  protected readonly dialogSize = DialogSize;

  private toMessage(data: any): ActivityMessageModel[] {
    const sortData = _.orderBy(
      data.map((item: any) => {
        return {
          ...item,
          time: DatetimeHelper.strGMTToTime(item.timeStamp),
        };
      }),
      ['time'],
      ['asc'],
    );
    const mapMessage = new Map<string, ActivityMessageModel[]>();
    const parentMessageList: ActivityMessageModel[] = [];
    sortData.forEach((item: any) => {
      if (!item.parentId) {
        parentMessageList.push({
          ...item,
          time: DatetimeHelper.strGMTToTime(item.timeStamp),
        });
      }
    });
    parentMessageList.forEach((item: any) => {
      mapMessage.set(item.id, []);
    });
    sortData.forEach((m: any) => {
      if (m.parentId && mapMessage.has(m.parentId)) {
        mapMessage.get(m.parentId)!.push(m);
      }
    });
    parentMessageList.forEach((m: any) => {
      if (mapMessage.has(m.id)) {
        m.children = _.orderBy(mapMessage.get(m.id), ['time'], ['asc']);
      }
    });

    return parentMessageList;
  }

  getData() {
    this.pipelineService.getActivity(this.item!.id).subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        this.messageList = this.toMessage(res.data);
        return;
      }
      this.toastService.responseError(res);
    });
    this.pipelineService.getTagableStaff(this.item!.id).subscribe((res: ApiResponseModel) => {
      this.tagableUser = res.data.map((item: any) => ({
        label: item.name,
        value: item.id,
      }));
    });
  }
}
