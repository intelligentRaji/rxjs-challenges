import { computed, Directive, ElementRef, inject } from '@angular/core';
import { injectFocusedElement } from './document-focus';

@Directive({
  selector: '[focusInside]',
  exportAs: 'focusInside',
})
export class FocusInside {
  private readonly focusedElement = injectFocusedElement();
  private readonly element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  readonly focusInside = computed(() => {
    const focused = this.focusedElement();
    return focused instanceof Node && this.element.contains(focused);
  });
}
