import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class TodoService {
  private todos: any[] = [];

  getTodos(): Observable<any[]> {
    return of(this.todos);
  }

  addTodo(todo: any): Observable<any> {
    this.todos.push(todo);
    return of({ success: true });
  }
}
