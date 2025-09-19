import { Directive, computed, input } from '@angular/core';

import { type VariantProps, cva } from 'class-variance-authority';
import type { ClassValue } from 'clsx';
import { mergeCssClass } from '../../../utils/mergeCss';

const badgeVariants = cva(
  'inline-flex w-fit shrink-0 items-center justify-center gap-1 overflow-hidden whitespace-nowrap rounded-2xl px-2 py-1 text-xs font-medium',
  {
    variants: {
      variant: {
        sky: 'bg-ui-sky text-ui-white',
        blue: 'bg-ui-blue text-ui-white',
        cloud: 'bg-ui-white text-ui-blue',
        cancel: 'bg-ui-red text-ui-white',
        coin: 'bg-ui-yellow text-ui-brown',
        grass: 'bg-ui-grass text-ui-white',
      },
    },
    defaultVariants: {
      variant: 'sky',
    },
  },
);

export type BadgeVariants = VariantProps<typeof badgeVariants>;

@Directive({
  selector: '[akBadge]',
  host: {
    '[class]': 'computedClass()',
  },
})
export class Badge {
  protected readonly computedClass = computed(() =>
    mergeCssClass(badgeVariants({ variant: this.variant() }), this.userClass()),
  );

  public readonly userClass = input<ClassValue>('', { alias: 'class' });
  public readonly variant = input<BadgeVariants['variant']>('sky');
}
