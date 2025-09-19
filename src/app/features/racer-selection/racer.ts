import { Stats } from './stats';

export interface Racer {
  id: string;
  name: string;
  kart: {
    image: string;
  };
  image: string;
  stats: Stats;
}
