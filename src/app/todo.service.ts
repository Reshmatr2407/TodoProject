import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';


export interface TodoItem{
  id:number;
  title:string;
  description:string;
  isCompleted:boolean;
}
@Injectable({
  providedIn: 'root'
})
export class TodoService {

  private apiUrl="http://localhost:5260/api/TodoApi";
  constructor(private http:HttpClient) {}
    
   getTodos():Observable<TodoItem[]>
   {
      return this.http.get<TodoItem[]>(this.apiUrl);
   }
   addTodo(title:string,description:string):Observable<TodoItem>
   {
      return this.http.post<TodoItem>(this.apiUrl,{title,description});
   }
 
     completeTodo(id: number): Observable<TodoItem> {
    return this.http.put<TodoItem>(`${this.apiUrl}/${id}`, {}); // Fixed URL interpolation
  }
  
}
