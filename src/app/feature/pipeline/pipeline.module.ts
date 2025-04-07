import { CdkDrag, CdkDropList } from '@angular/cdk/drag-drop';
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { SharedModule } from '../../shared/shared.module';
import { DealFormComponent } from './component/deal-form/deal-form.component';
import { PipelineCardComponent } from './component/pipeline-card/pipeline-card.component';
import { PipelineColumnComponent } from './component/pipeline-column/pipeline-column.component';
import { PipelineComponent } from './component/pipeline/pipeline.component';

@NgModule({
  declarations: [PipelineComponent, PipelineColumnComponent, PipelineCardComponent, DealFormComponent],
  imports: [RouterModule.forChild([{ path: '', component: PipelineComponent }]), SharedModule, CdkDropList, CdkDrag],
})
export class PipelineModule {}
