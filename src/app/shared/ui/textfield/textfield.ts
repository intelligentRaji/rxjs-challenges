import { Component } from '@angular/core';

@Component({
  selector: 'text-field',
  template: `
    <ng-content select="label"></ng-content>
    <ng-content select="[cInput]"></ng-content>
  `,
  host: {
    class: 'flex flex-col gap-1 text-slate-600 font-medium',
  },
})
export class TextField {}
