import { computed, inject, Injectable, linkedSignal, signal, untracked } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { AngularKartApi } from '../../api/angular-kart-api';
import { Store } from '../../core/store';
import { Race, RaceFilterOptions } from './models';
import { PagingTyped } from '../../components/shared/models/paging';

@Injectable({
  providedIn: 'root',
})
export class CupBuilderService {
  private readonly api = inject(AngularKartApi);
  private readonly store = inject(Store);

  private filterOptions = signal<RaceFilterOptions>(
    {
      difficulty: null,
      location: null,
    },
    {
      equal: (a, b) => {
        return a === b || (a.difficulty === b.difficulty && a.location === b.location);
      },
    },
  );

  private page = linkedSignal<number>(() => {
    this.filterOptions();
    return 1;
  });

  private paging = computed<PagingTyped<Race>>(() => {
    return {
      limit: 6,
      order: 'asc',
      page: this.page(),
      sort: 'name',
    };
  });

  private readonly racesResource = rxResource({
    params: () => ({
      paging: this.paging(),
      filter: this.filterOptions(),
    }),
    stream: ({ params }) => {
      return this.api.getRaces(params.paging, params.filter);
    },
    defaultValue: [],
  });

  races = computed(() => {
    let races: Race[] = [];
    if (this.racesResource.hasValue()) {
      races = this.racesResource.value().slice(
        0,
        untracked(() => this.paging().limit - 1),
      );
    }
    return races;
  });

  hasNextPage = computed(() => {
    if (this.racesResource.hasValue()) {
      return this.racesResource.value().length === untracked(() => this.paging().limit);
    }
    return false;
  });

  hasPreviousPage = computed(() => {
    return this.page() > 1;
  });

  isError = computed(() => {
    return this.racesResource.status() === 'error';
  });

  nextPage() {
    if (this.hasNextPage()) {
      this.page.update((p) => ++p);
    }
  }
  previousPage() {
    if (this.hasPreviousPage()) {
      this.page.update((p) => --p);
    }
  }

  isLoading = this.racesResource.isLoading;

  filter(filterOptions: RaceFilterOptions) {
    this.filterOptions.update((o) => ({
      ...o,
      difficulty: filterOptions.difficulty,
      location: filterOptions.location,
    }));
  }
}
