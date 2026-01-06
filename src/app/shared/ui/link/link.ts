import { Component, Directive, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';
import { provideStyles, WithStyles } from '../with-styles/with-styles';

@Component({
  template: '',
  styleUrl: './link.css',
  encapsulation: ViewEncapsulation.None,
})
class LinkStyles {}

@Directive({
  selector: '[link]',
  providers: [provideStyles(LinkStyles)],
  hostDirectives: [
    WithStyles,
    {
      directive: RouterLink,
      inputs: ['routerLink: link'],
    },
  ],
  host: {
    class: 'test',
  },
})
export class Link {}
