import { ChangeDetectionStrategy, Component, Directive, ViewEncapsulation } from '@angular/core';
import { provideStyles, WithStyles } from '../with-styles/with-styles';

@Component({
  selector: 'input-styles',
  template: '',
  styleUrl: './input.css',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class InputStyles {}

@Directive({
  selector: '[cInput]',
  providers: [provideStyles(InputStyles)],
  hostDirectives: [WithStyles],
})
export class CInput {}
