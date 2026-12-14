import { Component } from '@angular/core';
import { AppShell } from './core/layouts/app-shell/app-shell';

@Component({
  imports: [AppShell],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {}
