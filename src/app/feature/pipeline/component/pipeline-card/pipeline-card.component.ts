import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { SizeEnum } from '@enum/size.enum';
import { OptionModel } from '@model/base/option.model';
import { DealCardModel } from '@model/pipeline/deal-card.model';
import { PipelineDataService } from '../../service/pipeline-data.service';

@Component({
  selector: 'app-pipeline-card',
  templateUrl: './pipeline-card.component.html',
  styleUrl: './pipeline-card.component.scss',
})
export class PipelineCardComponent implements OnChanges {
  @Input() card!: DealCardModel;
  sizeEnum = SizeEnum;

  constructor(private pipelineDataService: PipelineDataService) {}

  ngOnChanges(changes: SimpleChanges): void {
    const { card } = changes;
    if (card && card.currentValue) {
      this.card.status = this.pipelineDataService.priorities.find((item: OptionModel) => item.value === this.card.priority)?.label;
    }
  }
}
