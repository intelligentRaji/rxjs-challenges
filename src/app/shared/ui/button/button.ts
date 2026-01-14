import { Component } from '@angular/core';

@Component({
  selector: 'button[cButton], a[cButton]',
  template: `<ng-content />`,
  styleUrl: './button.css',
})
export class Button {}
