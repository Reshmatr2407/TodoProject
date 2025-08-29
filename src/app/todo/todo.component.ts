import { Component, OnInit } from '@angular/core';
import { TodoItem, TodoService } from '../todo.service';

@Component({
  selector: 'app-todo',
  templateUrl: './todo.component.html',
  styleUrls: ['./todo.component.css']
})
export class TodoComponent implements OnInit {

  todos:TodoItem[]=[];
  newTask='';
  newDescription='';
  constructor(private todoService:TodoService) { }

  ngOnInit(): void {
    this.loadTodos();
  }
loadTodos()
{
  this.todoService.getTodos().subscribe(data=>this.todos=data);
}
addTodo()
{
  if(!this.newTask.trim()) return;
  this.todoService.addTodo(this.newTask,this.newDescription).subscribe(()=>{
    this.newTask='';
    this.newDescription='';
    this.loadTodos();
  });
}
completeTodo(id:number)
{
  this.todoService.completeTodo(id).subscribe(()=>this.loadTodos());
}
}
