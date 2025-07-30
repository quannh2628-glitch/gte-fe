import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';

@Component({
  selector: 'app-rating',
  templateUrl: './rating.component.html',
  styleUrl: './rating.component.scss',
})
export class RatingComponent implements OnChanges {
  @Input() totalStar = 5;
  @Input() rating = 0;
  star: number[] = [];
  half: number[] = [];
  less: number[] = [];

  ngOnChanges(changes: SimpleChanges): void {
    this.star = [];
    this.half = [];
    this.less = [];
    if (!this.rating) {
      for (let i = 0; i < this.totalStar; i++) {
        this.less.push(i);
      }
      return;
    }
    const countStar = Math.floor(this.rating);
    for (let i = 0; i < countStar; i++) {
      this.star.push(i);
    }
    const decimal = this.rating - countStar;
    if (decimal > 0) {
      for (let i = 0; i < decimal; i++) {
        this.half.push(i);
      }
    }
    const countLess = this.totalStar - countStar - this.half.length;
    if (countLess > 0) {
      for (let i = 0; i < countLess; i++) {
        this.less.push(i);
      }
    }
  }
}
