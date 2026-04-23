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
    deleteTodo(todoId){
        const n = this.todos.length;
        for(let i = 0; i < n; i++){
            const todo = this.todos[i];
            if(todo.id == todoId){
                this.todos.splice(i, 1);
                break;
            }
        }
    }
}
