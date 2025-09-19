import { Component, computed, input, output, untracked } from '@angular/core';
import { CardModule } from '../../../../components/ui/card/card-module';
import { Button } from '../../../../components/ui/buttons/button';
import { RacerStats } from '../racer-stats/racer-stats';
import { Racer } from '../../racer';
import { Stats } from '../../stats';

@Component({
  selector: 'ak-racer-preview',
  imports: [CardModule, Button, RacerStats],
  templateUrl: './racer-preview.html',
})
export class RacerPreview {
  cancelSelection = output();
  confirmRacer = output();

  racer = input<Racer>();

  stats = computed<Stats>(
    () =>
      this.racer()?.stats ?? {
        speed: 0,
        acceleration: 0,
        handling: 0,
        weight: 0,
      },
  );

  racerImage = computed(() => {
    return this.racer()?.image;
  });

  racerName = computed(() => {
    return this.racer()?.name ?? '???';
  });

  kartImage = computed(() => {
    return this.racer()?.kart.image ?? 'unknown.png';
  });
}
