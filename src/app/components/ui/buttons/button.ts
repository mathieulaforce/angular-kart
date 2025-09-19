import { computed, Directive, input } from '@angular/core';
import { cva, type VariantProps } from 'class-variance-authority';
import { ClassValue } from 'clsx';
import { mergeCssClass } from '../../../utils/mergeCss';

const buttonVariants = cva(
  'rounded-3xl p-4 uppercase cursor-pointer text-center disabled:bg-text-secondary disabled:cursor-not-allowed select-none',
  {
    variants: {
      variant: {
        default: '',
        sky: 'bg-ui-sky text-ui-white hover:bg-ui-sky/80',
        blue: 'bg-ui-blue text-ui-white hover:bg-ui-sky  ',
        cloud: 'bg-ui-white text-ui-blue',
        cancel: 'bg-ui-red text-ui-white hover:bg-ui-red/80',
        coin: 'bg-ui-yellow text-ui-brown hover:bg-ui-yellow/80',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
);

export type ButtonVariants = VariantProps<typeof buttonVariants>;

@Directive({
  selector: '[akButton]',
  host: {
    '[class]': 'computedClass()',
  },
})
export class Button {
  readonly userClass = input<ClassValue>('', { alias: 'class' });
  readonly variant = input<ButtonVariants['variant']>('default');

  protected readonly computedClass = computed(() => {
    return mergeCssClass(buttonVariants({ variant: this.variant() }), this.userClass());
  });
}
