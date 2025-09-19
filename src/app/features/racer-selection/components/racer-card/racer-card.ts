import { Component, input, output } from '@angular/core';
import { Card } from '../../../../components/ui/card/card';
import { Button } from '../../../../components/ui/buttons/button';
import { Racer } from '../../racer';
import { CardModule } from '../../../../components/ui/card/card-module';

@Component({
  selector: 'ak-racer-card',
  imports: [Card, CardModule, Button],
  templateUrl: './racer-card.html',
})
export class RacerCard {
  racer = input.required<Racer>();
  highlight = input<boolean>(false);
  selectRacer = output();
}
