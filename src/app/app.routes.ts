import { Routes } from '@angular/router';
import { HomePage } from './features/home/pages/home-page/home-page';
import { RacerSelectionPage } from './features/racer-selection/pages/racer-selection-page/racer-selection-page';
import { CupBuilderPage } from './features/cup-builder/pages/cup-builder-page/cup-builder-page';

export const routes: Routes = [
  {
    path: '',
    component: HomePage,
  },
  { path: 'kart-selection', component: RacerSelectionPage },
  { path: 'cup-builder', component: CupBuilderPage },
];
