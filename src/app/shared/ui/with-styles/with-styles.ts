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
  private readonly environmentInjector = inject(EnvironmentInjector);
  private readonly destroy = inject(DestroyRef);
  private readonly refs = inject(STYLES, { self: true }).map((style) =>
    createComponent(style, {
      environmentInjector: this.environmentInjector,
    }),
  );

  constructor() {
    this.destroy.onDestroy(() => {
      for (const ref of this.refs) {
        ref.destroy();
      }
    });
  }
}
