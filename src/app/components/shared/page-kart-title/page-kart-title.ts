import { Component, input } from '@angular/core';

@Component({
  selector: 'ak-page-kart-title',
  imports: [],
  templateUrl: './page-kart-title.html',
})
export class PageKartTitle {
  title = input.required<string>();
}
