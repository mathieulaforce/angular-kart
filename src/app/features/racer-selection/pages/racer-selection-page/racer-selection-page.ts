import { Component, effect, inject, signal } from '@angular/core';
import { RacerList } from '../../components/racer-list/racer-list';
import { RacerPreview } from '../../components/racer-preview/racer-preview';
import { Racer } from '../../racer';
import { RacerService } from '../../racer-service';
import { Router } from '@angular/router';
import { PageKartTitle } from '../../../../components/shared/page-kart-title/page-kart-title';
import { MenuSelectionPageTemplate } from '../../../../components/templates/menu-selection-page-template/menu-selection-page-template';

@Component({
  selector: 'ak-kart-selection-page',
  imports: [RacerList, RacerPreview, MenuSelectionPageTemplate, PageKartTitle],
  templateUrl: './racer-selection-page.html',
})
export class RacerSelectionPage {
  private readonly racerService = inject(RacerService);
  private readonly router = inject(Router);

  racers = this.racerService.racers;
  isLoading = this.racerService.isLoading;
  isError = this.racerService.isError;

  selectedRacer = signal<Racer | undefined>(undefined);

  constructor() {
    effect(() => {
      if (this.racerService.racerConfirmed()) {
        this.router.navigate(['/cup-builder']);
      }
    });
  }

  confirmRacer() {
    const racer = this.selectedRacer();
    if (!racer) {
      return;
    }
    this.racerService.confirmRacer(racer);
  }

  reload() {
    this.racerService.reload();
  }
}
