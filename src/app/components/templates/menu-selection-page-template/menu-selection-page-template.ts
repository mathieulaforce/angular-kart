import { Component, computed, input, output } from '@angular/core';
import { Loading } from '../../shared/loading/loading';
import { Button } from '../../ui/buttons/button';

@Component({
  selector: 'ak-menu-selection-page-template',
  imports: [Loading, Button],
  templateUrl: './menu-selection-page-template.html',
})
export class MenuSelectionPageTemplate {
  isLoading = input<boolean>(false);
  isError = input<boolean>(false);
  reload = output<void>();
  canDisplayContent = computed(() => !this.isLoading() && !this.isError());
}
