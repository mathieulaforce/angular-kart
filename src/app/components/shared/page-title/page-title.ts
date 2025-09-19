import { Component, input } from '@angular/core';

@Component({
  selector: 'ak-page-title',
  imports: [],
  templateUrl: './page-title.html',
})
export class PageTitle {
  title = input.required<string>();
  image = input.required<string>();
}
