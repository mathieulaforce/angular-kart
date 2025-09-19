import { Component, input, model } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'ak-select',
  imports: [FormsModule],
  templateUrl: './select.html',
})
export class Select {
  //TODO make this component headless
  options = input.required<readonly string[]>();
  label = input.required<string>();
  selectedOption = model<string>();
}
