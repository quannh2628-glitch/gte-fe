import { Component, ElementRef, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { SizeEnum } from '@enum/size.enum';

@Component({
  selector: 'app-rating',
  templateUrl: './rating.component.html',
  styleUrl: './rating.component.scss',
})
export class RatingComponent implements OnChanges {
  @Input() totalStar = 5;
  @Input() isInteger = false;
  @Input() rating = 0;
  @Output() ratingChange = new EventEmitter();
  star: number[] = [];
  half: number[] = [];
  less: number[] = [];
  sizeEnum = SizeEnum;
  starLength = 24;
  padding = 8;
  constructor(private elementRef: ElementRef) {}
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
    this.star = this._generateArr(countStar);
    const decimal = this.rating - countStar;
    if (decimal > 0) {
      this.half = this._generateArr(decimal);
    }
    const countLess = this.totalStar - countStar - this.half.length;
    if (countLess > 0) {
      this.less = this._generateArr(countLess);
    }
  }

  onRating(event: any) {
    const currentX = event.x;
    const el = this.elementRef.nativeElement;
    const bounding = el.getBoundingClientRect();
    const startX = bounding.x;
    const point = currentX - startX;
    const starNum = Math.floor(point / (this.starLength + this.padding));
    const less = point - starNum * (this.starLength + this.padding);
    if (this.isInteger || less > this.starLength / 2) {
      this.star = this._generateArr(starNum + 1);
      this.half = [];
      this.less = this._generateArr(this.totalStar - starNum - 1);
    } else {
      this.star = this._generateArr(starNum);
      this.half = this._generateArr(1);
      this.less = this._generateArr(this.totalStar - starNum - 1);
    }
    this.ratingChange.emit(this.star.length + this.half.length * 0.5);
  }

  private _generateArr(length: number) {
    const arr = [];
    for (let i = 0; i < length; i++) {
      arr.push(i);
    }
    return arr;
  }
}
