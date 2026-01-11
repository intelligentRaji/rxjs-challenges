import { Component } from '@angular/core';
import { TextField } from '../shared/ui/textfield/textfield';
import { CInput } from '../shared/ui/input/input';
import { Button } from '../shared/ui/button/button';
import { FocusInside } from './focus-inside/focus-inside.directive';

@Component({
  selector: 'focus-page',
  imports: [TextField, CInput, Button, FocusInside],
  templateUrl: './focus.html',
  host: {
    class: 'py-4 flex flex-col gap-4 test w-1/2 mx-auto',
  },
})
export class Focus {}
