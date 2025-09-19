import { Component, computed, input } from '@angular/core';
import { Race } from '../../models';
import { CardModule } from '../../../../components/ui/card/card-module';
import { Badge, BadgeVariants } from '../../../../components/ui/badge/badge';

@Component({
  selector: 'ak-race-card',
  imports: [CardModule, Badge],
  templateUrl: './race-card.html',
})
export class RaceCard {
  race = input.required<Race>();

  difficultyVariant = computed<BadgeVariants['variant']>(() => {
    switch (this.race().difficulty) {
      case 'Easy':
        return 'grass';
      case 'Medium':
        return 'sky';
      case 'Hard':
        return 'coin';
      case 'Expert':
        return 'cancel';
    }
  });
}
