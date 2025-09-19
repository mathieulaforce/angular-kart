import { Component, input } from '@angular/core';
import { Stats } from '../../stats';
import { Rating } from '../rating/rating';

@Component({
  selector: 'ak-racer-stats',
  imports: [Rating],
  templateUrl: './racer-stats.html',
})
export class RacerStats {
  stats = input.required<Stats>();
}
