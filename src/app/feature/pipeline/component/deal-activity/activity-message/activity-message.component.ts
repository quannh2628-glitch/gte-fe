import { Component, EventEmitter, Input, Output } from '@angular/core';
import { OptionModel } from '@model/base/option.model';
import { PipelineService } from '@service/pipeline.service';
import { ToastService } from '@service/toast.service';
import { ActivityMessageModel } from '../../../model/activity-message.model';

@Component({
  selector: 'app-activity-message',
  templateUrl: './activity-message.component.html',
  styleUrl: './activity-message.component.scss',
})
export class ActivityMessageComponent {
  @Input() message!: ActivityMessageModel;
  @Input() tagableUser: OptionModel[] = [];
  @Output() reload = new EventEmitter();
  showReply = false;

  constructor(
    private pipelineService: PipelineService,
    private toastService: ToastService,
  ) {}

  onReply() {
    if (!this.showReply) {
      this.showReply = true;
    }
  }

  onReload() {
    this.reload.emit();
  }
}
