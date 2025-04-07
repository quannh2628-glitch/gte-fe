import { CdkDragDrop } from '@angular/cdk/drag-drop';
import { Component, OnInit } from '@angular/core';
import { DealCardModel } from '@model/pipeline/deal-card.model';
import { PipelineColumnConfig } from '../../config/pipeline.config';

@Component({
  selector: 'app-pipeline',
  templateUrl: './pipeline.component.html',
  styleUrl: './pipeline.component.scss',
})
export class PipelineComponent implements OnInit {
  pipelineColumns = [...PipelineColumnConfig];
  connectedDropListIds: string[] = this.pipelineColumns.map((item) => item.key);

  onAddDeal() {}

  ngOnInit(): void {
    this.initData();
  }

  private initData() {
    this.pipelineColumns.forEach((item, index) => {
      for (let i = 0; i < 10; i++) {
        item.data.push({
          id: index * 10 + i + '',
          label: `Deal ${index * 10 + i + ''}`,
        });
      }
    });
  }

  onDrop(event: CdkDragDrop<DealCardModel[], any>) {
    console.log('drop', event);
    if (event.previousContainer === event.container) {
      this.moveItemInArray(event.container, event.previousIndex, event.currentIndex);
    } else {
      this.transferArrayItem(event.previousContainer, event.container, event.previousIndex, event.currentIndex);
    }
  }

  moveItemInArray(container: any, prev: number, curr: number) {
    const column = this.pipelineColumns.find((item) => item.key === container.id);
    if (!column) {
      return;
    }
    const item = column.data[prev];
    column.data.splice(prev, 1);
    column.data.splice(curr, 0, item);
  }

  transferArrayItem(previousContainer: any, currentContainer: any, prev: number, curr: number) {
    const preColumn = this.pipelineColumns.find((item) => item.key === previousContainer.id);
    const currColumn = this.pipelineColumns.find((item) => item.key === currentContainer.id);
    if (!preColumn || !currColumn) {
      return;
    }
    const item = preColumn.data[prev];
    preColumn.data.splice(prev, 1);
    currColumn.data.splice(curr, 0, item);
  }
}
