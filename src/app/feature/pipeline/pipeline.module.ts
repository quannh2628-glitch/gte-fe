import { CdkDrag, CdkDropList } from '@angular/cdk/drag-drop';
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { SharedModule } from '../../shared/shared.module';
import { ActivityMessageComponent } from './component/deal-activity/activity-message/activity-message.component';
import { ChatBoxComponent } from './component/deal-activity/chat-box/chat-box.component';
import { DealActivityComponent } from './component/deal-activity/deal-activity.component';
import { DealFormComponent } from './component/deal-form/deal-form.component';
import { PipelineCardComponent } from './component/pipeline-card/pipeline-card.component';
import { PipelineColumnComponent } from './component/pipeline-column/pipeline-column.component';
import { PipelineComponent } from './component/pipeline/pipeline.component';
import { DropdownItemResolver } from './service/dropdown-item.resolver';

@NgModule({
  declarations: [
    PipelineComponent,
    PipelineColumnComponent,
    PipelineCardComponent,
    DealFormComponent,
    DealActivityComponent,
    ActivityMessageComponent,
    ChatBoxComponent,
  ],
  imports: [
    RouterModule.forChild([
      {
        path: '',
        component: PipelineComponent,
        resolve: {
          dropdownItems: DropdownItemResolver,
        },
      },
    ]),
    SharedModule,
    CdkDropList,
    CdkDrag,
  ],
})
export class PipelineModule {}
