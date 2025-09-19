import { computed, Directive, input } from '@angular/core';
import { mergeCssClass } from '../../../utils/mergeCss';
import { ClassValue } from 'clsx';

@Directive({
  selector: '[akCardFooter]',
  host: {
    '[class]': 'computedClass()',
  },
})
export class CardFooter {
  public readonly userClass = input<ClassValue>('', { alias: 'class' });
  protected readonly computedClass = computed(() =>
    mergeCssClass('[.border-t]:pt-6 flex items-center px-6', this.userClass()),
  );
}
