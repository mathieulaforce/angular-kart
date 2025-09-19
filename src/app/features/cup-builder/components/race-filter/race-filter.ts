import { Component, computed, inject, signal } from '@angular/core';
import { Select } from '../../../../components/ui/select/select';
import {
  difficulties,
  Difficulty,
  LocationType,
  locationTypes,
  RaceFilterOptions,
} from '../../models';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { exhaustMap, of } from 'rxjs';
import { CupBuilderService } from '../../cup-builder-service';

@Component({
  selector: 'ak-race-filter',
  imports: [Select],
  templateUrl: './race-filter.html',
})
export class RaceFilter {
  cupBuildingService = inject(CupBuilderService);

  difficulty = signal<Difficulty | ''>('');
  location = signal<LocationType | ''>('');

  difficultyOptions = difficulties;
  locationOptions = locationTypes;

  filter = computed<RaceFilterOptions>(() => {
    const difficulty = (this.difficulty() === '' ? null : this.difficulty()) as Difficulty | null;
    const location = this.location() === '' ? null : (this.location() as LocationType | null);

    return {
      difficulty: difficulty,
      location: location,
    };
  });

  filter$ = toObservable(this.filter).pipe(
    exhaustMap((f) => {
      this.cupBuildingService.filter(f);
      return of(this.filter);
    }),
  );

  e = toSignal(this.filter$);

  // constructor() {
  //   effect(() => this.cupBuildingService.filter(this.filter()));
  // }
}
