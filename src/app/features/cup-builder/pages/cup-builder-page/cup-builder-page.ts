import { Component, computed, inject, signal } from '@angular/core';
import { CupBuilderService } from '../../cup-builder-service';
import { CardModule } from '../../../../components/ui/card/card-module';
import { RaceList } from '../../components/race-list/race-list';
import { RaceCard } from '../../components/race-card/race-card';
import { Race } from '../../models';
import { NgClass } from '@angular/common';
import { PageKartTitle } from '../../../../components/shared/page-kart-title/page-kart-title';
import { RaceFilter } from '../../components/race-filter/race-filter';
import { MenuSelectionPageTemplate } from '../../../../components/templates/menu-selection-page-template/menu-selection-page-template';

@Component({
  selector: 'ak-cup-builder-page',
  imports: [
    MenuSelectionPageTemplate,
    CardModule,
    RaceList,
    RaceCard,
    NgClass,
    PageKartTitle,
    RaceFilter,
  ],
  templateUrl: './cup-builder-page.html',
})
export class CupBuilderPage {
  private readonly cupBuilderService = inject(CupBuilderService);

  races = this.cupBuilderService.races;
  filteredRaces = this.cupBuilderService.races;
  isLoading = this.cupBuilderService.isLoading;
  isError = this.cupBuilderService.isError;

  selectedRaces = signal<Race[]>([]);

  pagingControls = computed(() => ({
    previousPage: this.cupBuilderService.hasPreviousPage(),
    nextPage: this.cupBuilderService.hasNextPage(),
  }));

  nextPage() {
    this.cupBuilderService.nextPage();
  }

  previousPage() {
    this.cupBuilderService.previousPage();
  }

  addRace(race: Race) {
    if (this.isSelectedRace(race)) {
      return;
    }
    this.selectedRaces.update((v) => {
      v.push(race);
      return v;
    });
  }

  removeRace(race: Race) {
    if (!this.isSelectedRace(race)) {
      return;
    }
    this.selectedRaces.update((v) => {
      return v.filter((selectedRace) => race !== selectedRace);
    });
  }

  isSelectedRace(race: Race) {
    return this.selectedRaces().find((r) => r.id === race.id);
  }
}
