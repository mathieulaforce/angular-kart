import { Component, inject } from '@angular/core';
import { Button } from '../../../../components/ui/buttons/button';
import { PageTitle } from '../../../../components/shared/page-title/page-title';
import { CenteredPageTemplate } from '../../../../components/templates/centered-page-template/centered-page-template';
import { Store } from '../../../../core/store';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'ak-home-page',
  imports: [Button, PageTitle, CenteredPageTemplate, RouterLink],
  templateUrl: './home-page.html',
})
export class HomePage {
  private readonly store = inject(Store);

  constructor() {
    this.store.clearState();
  }
}
