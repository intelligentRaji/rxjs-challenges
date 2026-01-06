import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgOptimizedImage } from '@angular/common';
import { Card } from '../shared/ui/card/card';

@Component({
  selector: 'home',
  imports: [RouterLink, NgOptimizedImage, Card],
  templateUrl: './home.html',
  host: {
    class: 'flex grow items-center justify-center test2',
  },
})
export class Home {
  menuItems = [{ label: 'Focus Challenge', route: '/focus' }];
}
