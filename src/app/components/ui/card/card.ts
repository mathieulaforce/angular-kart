import { computed, Directive, input } from '@angular/core';
import { cva, VariantProps } from 'class-variance-authority';
import { ClassValue } from 'clsx';
import { mergeCssClass } from '../../../utils/mergeCss';

export const cardVariants = cva(
  'text-card-foreground flex flex-col gap-6 rounded-3xl shadow-3xl border py-8 [&>*]:px-8 shadow-sm ',
  {
    variants: {
      variant: {
        cloud: 'bg-ui-white text-ui-blue border-ui-sky-500 ',
      },
    },
    defaultVariants: {
      variant: 'cloud',
    },
  },
);
export type CardVariants = VariantProps<typeof cardVariants>;

@Directive({
  selector: '[akCard]',
  host: {
    '[class]': 'computedClass()',
  },
})
export class Card {
  public readonly userClass = input<ClassValue>('', { alias: 'class' });
  readonly variant = input<CardVariants['variant']>('cloud');

  protected readonly computedClass = computed(() => {
    return mergeCssClass(cardVariants({ variant: this.variant() }), this.userClass());
  });
}
