import { computed, effect, Injectable, signal } from '@angular/core';
import { Racer } from '../features/racer-selection/racer';

interface StoreState {
  selectedRacerId: string | null;
  racers: Racer[];
}

const initialState: StoreState = {
  selectedRacerId: null,
  racers: [] as Racer[],
};

@Injectable({
  providedIn: 'root',
})
export class Store {
  private _state = signal<StoreState>({ ...initialState });

  constructor() {
    effect(() => {
      const state = this._state();
      console.log('Store state changed:', state);
    });
  }

  clearState() {
    this._state.set({ ...initialState });
  }

  setRacers(racers: Racer[]) {
    this._state.update((s) => ({ ...s, racers }));
  }

  setSelectedRacerId(racerId: string | null) {
    this._state.update((s) => ({ ...s, selectedRacerId: racerId }));
  }

  getSelectedRacerId = computed(() => {
    return this._state().selectedRacerId;
  });
}
