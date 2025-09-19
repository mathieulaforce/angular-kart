import { computed, Directive, input } from '@angular/core';
import { cva, VariantProps } from 'class-variance-authority';
import { ClassValue } from 'clsx';
import { mergeCssClass } from '../../../utils/mergeCss';

export const paperVariants = cva('rounded-3xl p-4 shadow-3xl', {
  variants: {
    variant: {
      cloud: 'bg-ui-white text-ui-blue',
    },
  },
  defaultVariants: {
    variant: 'cloud',
  },
});

export type PaperVariants = VariantProps<typeof paperVariants>;

@Directive({
  selector: '[akPaper]',
  host: {
    '[class]': 'computedClass()',
  },
})
export class Paper {
  readonly userClass = input<ClassValue>('', { alias: 'class' });
  readonly variant = input<PaperVariants['variant']>('cloud');

  protected readonly computedClass = computed(() => {
    return mergeCssClass(paperVariants({ variant: this.variant() }), this.userClass());
  });
}
