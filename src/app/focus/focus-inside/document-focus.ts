import { DOCUMENT, inject, InjectionToken } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import {
  combineLatest,
  fromEvent,
  map,
  merge,
  Observable,
  of,
  repeat,
  shareReplay,
  startWith,
  switchMap,
  takeUntil,
} from 'rxjs';

export function injectFocusedElement() {
  return toSignal(inject(FOCUSED_ELEMENT), {
    initialValue: null,
  });
}

export const FOCUSED_ELEMENT = new InjectionToken<Observable<EventTarget | null>>(
  'FOCUSED_ELEMENT',
  {
    providedIn: 'root',
    factory: () => {
      const document = inject(DOCUMENT);

      const focusIn = fromEvent<FocusEvent>(document, 'focusin');
      const focusOut = fromEvent<FocusEvent>(document, 'focusout');
      const mouseDown = of(null).pipe(
        switchMap(() => fromEvent<MouseEvent>(document, 'mousedown')),
        takeUntil(focusOut),
        repeat({ delay: () => focusIn }),
      );

      const focusInTarget = focusIn.pipe(map((event) => event.target));
      const focusOutTarget = focusOut.pipe(map((event) => event.relatedTarget));
      const mouseDownTarget = mouseDown.pipe(
        map((event) => {
          const label = event
            .composedPath()
            .find((element) => element instanceof HTMLLabelElement);
          return label?.control ?? null;
        }),
        startWith(null),
      );

      return merge(
        focusInTarget,
        combineLatest({
          focusOutTarget,
          mouseDownTarget,
        }).pipe(
          map(({ focusOutTarget, mouseDownTarget }) => focusOutTarget ?? mouseDownTarget),
        ),
      ).pipe(
        shareReplay({
          bufferSize: 1,
          refCount: true,
        }),
      );
    },
  },
);
