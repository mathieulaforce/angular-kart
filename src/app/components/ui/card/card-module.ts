import { NgModule } from '@angular/core';
import { Card } from './card';
import { CardFooter } from './card-footer';
import { CardHeader } from './card-header';
import { CardImage } from './card-image';
import { CardTitle } from './card-title';
import { CardBody } from './card-body';

@NgModule({
  declarations: [],
  imports: [Card, CardFooter, CardHeader, CardImage, CardTitle, CardBody],
  exports: [Card, CardFooter, CardHeader, CardImage, CardTitle, CardBody],
})
export class CardModule {}
