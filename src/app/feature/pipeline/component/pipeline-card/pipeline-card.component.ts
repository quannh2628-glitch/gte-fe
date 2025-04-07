import { Component, Input } from '@angular/core';
import { SizeEnum } from '@enum/size.enum';
import { DealCardModel } from '@model/pipeline/deal-card.model';

@Component({
  selector: 'app-pipeline-card',
  templateUrl: './pipeline-card.component.html',
  styleUrl: './pipeline-card.component.scss',
})
export class PipelineCardComponent {
  @Input() card!: DealCardModel;
  sizeEnum = SizeEnum;
}
