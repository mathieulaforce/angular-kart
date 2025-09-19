import { computed, effect, inject, Injectable } from '@angular/core';
import { AngularKartApi } from '../../api/angular-kart-api';
import { rxResource } from '@angular/core/rxjs-interop';
import { Racer } from './racer';
import { Store } from '../../core/store';

@Injectable({
  providedIn: 'root',
})
export class RacerService {
  private readonly api = inject(AngularKartApi);
  private readonly store = inject(Store);

  private readonly racerResource = rxResource({
    stream: () => {
      return this.api.getRacers();
    },
    defaultValue: [],
  });

  constructor() {
    effect(() => {
      const racers = this.racers();
      this.store.setRacers(racers);
    });
  }

  racers = computed<Racer[]>(() => {
    let racers: Racer[] = [];
    if (this.racerResource.hasValue()) {
      racers = this.racerResource.value();
    }
    return racers;
  });

  isError = computed(() => {
    return this.racerResource.status() === 'error';
  });

  isLoading = this.racerResource.isLoading;

  racerConfirmed = computed(() => {
    return this.store.getSelectedRacerId() !== null;
  });

  reload() {
    this.racerResource.reload();
  }

  confirmRacer(racer: Racer) {
    this.store.setSelectedRacerId(racer.id);
  }
}
