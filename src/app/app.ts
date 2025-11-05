import { Component, signal } from '@angular/core';
import { Pai } from './pai/pai';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Pai],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('exercicio-ada2');
}
