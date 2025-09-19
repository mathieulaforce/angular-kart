import { computed, Directive, input } from '@angular/core';
import { mergeCssClass } from '../../../utils/mergeCss';
import { ClassValue } from 'clsx';

@Directive({
  selector: '[akCardBody]',
  host: {
    '[class]': 'computedClass()',
  },
})
export class CardBody {
  public readonly userClass = input<ClassValue>('', { alias: 'class' });
  protected readonly computedClass = computed(() =>
    mergeCssClass('@container/card-body px-6', this.userClass()),
  );
}
