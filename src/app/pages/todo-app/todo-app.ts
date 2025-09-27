import { Component, signal, computed, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Task {
  id: number;
  title: string;
  status: 'Pending' | 'Completed' | 'On Hold';
  editing?: boolean;
}

@Component({
  selector: 'app-todo-app',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './todo-app.html',
  styleUrls: ['./todo-app.css']
})
export class TodoApp {
  // Signals
  tasks = signal<Task[]>(this.loadTasks());
  newTask = signal('');
  filter = signal<'All' | 'Pending' | 'Completed' | 'On Hold'>('All');
  search = signal('');

  constructor() {
    // Auto-save to localStorage whenever tasks change
    effect(() => {
      localStorage.setItem('tasks', JSON.stringify(this.tasks()));
    });
  }

  // Load tasks from localStorage
  private loadTasks(): Task[] {
    const saved = localStorage.getItem('tasks');
    return saved ? JSON.parse(saved) : [];
  }

  // Computed list
  filteredTasks = computed(() => {
    let list = this.tasks();

    if (this.filter() !== 'All') {
      list = list.filter(t => t.status === this.filter());
    }

    if (this.search().trim()) {
      list = list.filter(t =>
        t.title.toLowerCase().includes(this.search().toLowerCase())
      );
    }

    return list;
  });

  // Add new task
  addTask() {
    if (!this.newTask().trim()) return;

    this.tasks.update(old => [
      ...old,
      { id: Date.now(), title: this.newTask().trim(), status: 'Pending' }
    ]);
    this.newTask.set('');
  }

  // Change status
  changeStatus(task: Task, newStatus: 'Pending' | 'Completed' | 'On Hold') {
    this.tasks.update(old =>
      old.map(t => (t.id === task.id ? { ...t, status: newStatus } : t))
    );
  }

  // Delete task
  deleteTask(task: Task) {
    this.tasks.update(old => old.filter(t => t.id !== task.id));
  }

  // Toggle edit mode
  editTask(task: Task) {
    this.tasks.update(old =>
      old.map(t =>
        t.id === task.id ? { ...t, editing: true } : { ...t, editing: false }
      )
    );
  }

  // Save edited task
  saveTask(task: Task, newTitle: string) {
    this.tasks.update(old =>
      old.map(t =>
        t.id === task.id
          ? { ...t, title: newTitle.trim() || t.title, editing: false }
          : t
      )
    );
  }
}
