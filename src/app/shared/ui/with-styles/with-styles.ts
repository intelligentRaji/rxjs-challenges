import {
  createComponent,
  DestroyRef,
  Directive,
  EnvironmentInjector,
  inject,
  InjectionToken,
  Type,
} from '@angular/core';

export const STYLES = new InjectionToken<Type<unknown>>('STYLES');

export const provideStyles = (styles: Type<unknown>) => {
  return {
    provide: STYLES,
    useValue: styles,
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
    const component = createComponent(this.styles, {
      environmentInjector: this.environmentInjector,
    });

    this.destroy.onDestroy(() => {
      component.destroy();
    });
  }
}
