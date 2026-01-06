import { Component, Directive, ViewEncapsulation } from '@angular/core';
import { provideStyles, WithStyles } from '../with-styles/with-styles';

@Component({
  selector: 'card-styles',
  styleUrl: './card.css',
  template: '',
  encapsulation: ViewEncapsulation.None,
})
class CardStyles {}

@Directive({
  selector: '[card]',
  providers: [provideStyles(CardStyles)],
  hostDirectives: [WithStyles],
})
export class Card {}
