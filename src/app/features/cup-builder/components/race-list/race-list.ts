import { Component, computed, contentChild, input, output, TemplateRef } from '@angular/core';
import { Race } from '../../models';
import { NgTemplateOutlet } from '@angular/common';
import { Button } from '../../../../components/ui/buttons/button';

@Component({
  selector: 'ak-race-list',
  imports: [NgTemplateOutlet, Button],
  templateUrl: './race-list.html',
})
export class RaceList {
  races = input.required<Race[]>();

  pagingControls = input<{ previousPage: boolean; nextPage: boolean } | null>();

  hasPrevious = computed(() => this.pagingControls()?.previousPage);
  hasNext = computed(() => this.pagingControls()?.nextPage);

  nextPage = output();
  previousPage = output();

  itemTemplate = contentChild<TemplateRef<unknown>>(TemplateRef);
}
