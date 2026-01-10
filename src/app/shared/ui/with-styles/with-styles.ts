import {
  createComponent,
  DestroyRef,
  Directive,
  EnvironmentInjector,
  inject,
  InjectionToken,
  Type,
} from '@angular/core';

export const STYLES = new InjectionToken<Type<unknown>[]>('STYLES');

export const provideStyles = (styles: Type<unknown>) => {
  return {
    provide: STYLES,
    useValue: styles,
    multi: true,
  };
};

@Directive({
  selector: '[withStyles]',
})
export class WithStyles {
  private readonly styles = inject(STYLES);
  private readonly environmentInjector = inject(EnvironmentInjector);
  private readonly destroy = inject(DestroyRef);

  constructor() {
    for (const style of this.styles) {
      const component = createComponent(style, {
        environmentInjector: this.environmentInjector,
      });

      this.destroy.onDestroy(() => {
        component.destroy();
      });
    }
  }
}
