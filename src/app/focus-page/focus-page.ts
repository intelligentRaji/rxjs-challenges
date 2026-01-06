import { Component } from '@angular/core';
import { TextField } from '../shared/ui/textfield/textfield';
import { CInput } from '../shared/ui/input/input';

@Component({
  selector: 'focus-page',
  imports: [TextField, CInput],
  templateUrl: './focus-page.html',
  host: {
    class: 'py-4 flex flex-col gap-4 test',
  },
})
export class FocusPage {}
