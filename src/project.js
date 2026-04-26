import { parse } from "date-fns";

export class Project{
    constructor(name="Add name"){
        this._name = name;
        this._todos = [];
        this._id = crypto.randomUUID();
    }
    addNewTodo(todo){
        this._todos.push(todo);
    }
    get todos(){
        return this._todos;
    }
    get id(){
        return this._id;
    }
    get name(){
        return this._name;
    }
    set name(name){
        this._name = name;
    }
    deleteTodo(todoId){
        const n = this.todos.length;
        for(let i = 0; i < n; i++){
            const todo = this._todos[i];
            if(todo._id == todoId){
                this._todos.splice(i, 1);
                break;
            }
        }
    }
    getTodo(todoId){
        const n = this._todos.length;
        for(let i = 0; i < n; i++){
            const todo = this._todos[i];
            if(todo.id == todoId){
                return todo;
            }
        }
    }
    getTodosSortedByTime(){
        return this._todos.sort((a,b)=>{
            const timeA = parse(a._dueTime,'HH:mm',new Date());
            const timeB = parse(b._dueTime,'HH:mm',new Date());
            return timeA-timeB;
        });
    }
}
