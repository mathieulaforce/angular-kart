import { Component, computed, input } from '@angular/core';

@Component({
  selector: 'ak-rating',
  imports: [],
  templateUrl: './rating.html',
})
export class Rating {
  rating = input.required<number>();

  ratingPercentage = computed(() => (this.rating() / 5) * 100);
}
