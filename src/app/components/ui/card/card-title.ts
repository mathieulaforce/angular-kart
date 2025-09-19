import { computed, Directive, input } from '@angular/core';
import { mergeCssClass } from '../../../utils/mergeCss';
import { ClassValue } from 'clsx';

@Directive({
  selector: '[akCardTitle]',
  host: {
    '[class]': 'computedClass()',
  },
})
export class CardTitle {
  public readonly userClass = input<ClassValue>('', { alias: 'class' });
  protected readonly computedClass = computed(() =>
    mergeCssClass('font-semibold leading-none text-center', this.userClass()),
  );
}
