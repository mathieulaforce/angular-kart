import { computed, Directive, input } from '@angular/core';
import { ClassValue } from 'clsx';
import { mergeCssClass } from '../../../utils/mergeCss';

@Directive({
  selector: '[akCardImage]',
  host: {
    '[class]': 'computedClass()',
  },
})
export class CardImage {
  public readonly userClass = input<ClassValue>('', { alias: 'class' });
  protected readonly computedClass = computed(() =>
    mergeCssClass('w-full m-auto', this.userClass()),
  );
}
