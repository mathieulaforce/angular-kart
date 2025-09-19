import { computed, Directive, input } from '@angular/core';
import { mergeCssClass } from '../../../utils/mergeCss';
import { ClassValue } from 'clsx';

@Directive({
  selector: '[akCardHeader]',
  host: {
    '[class]': 'computedClass()',
  },
})
export class CardHeader {
  public readonly userClass = input<ClassValue>('', { alias: 'class' });
  protected readonly computedClass = computed(() =>
    mergeCssClass('@container/card-header flex flex-col gap-6', this.userClass()),
  );
}
