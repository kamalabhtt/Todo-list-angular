import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TodoApp } from './pages/todo-app/todo-app';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, TodoApp],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  protected readonly title = signal('todo-angular');
}
