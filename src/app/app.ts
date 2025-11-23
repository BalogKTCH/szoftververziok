import { Component, signal } from '@angular/core';
import { Szoft } from "./szoft/szoft";

@Component({
  selector: 'app-root',
  imports: [Szoft],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('szoftverziok');
}
