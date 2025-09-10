import { Component } from '@angular/core';
import { TodoService } from '../todo';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-todo-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './todo-form.html',
  styleUrls: ['./todo-form.css']
})
export class TodoFormComponent {
  title: string = '';

  constructor(private todoService: TodoService) {}

  addTodo() {
    const todo = { title: this.title, completed: false };
    this.todoService.addTodo(todo).subscribe(() => {
      console.log('Todo added successfully!');
      this.title = ''; // Optional: clear input after adding
    });
  }
}
