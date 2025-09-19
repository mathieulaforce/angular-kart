import clsx, { ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
export const mergeCssClass = (...classValues: ClassValue[]) => {
  return twMerge(clsx(classValues));
};
