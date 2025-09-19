import { Component, input, output } from '@angular/core';
import { RacerCard } from '../racer-card/racer-card';
import { Racer } from '../../racer';

@Component({
  selector: 'ak-racer-list',
  imports: [RacerCard],
  templateUrl: './racer-list.html',
})
export class RacerList {
  racers = input.required<Racer[]>();
  selectedRacer = input<Racer>();
  selectRacer = output<Racer>();

  onRacerSelected(racer: Racer) {
    this.selectRacer.emit(racer);
  }
}
