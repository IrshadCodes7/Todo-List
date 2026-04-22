export class Project{
    constructor(name){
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
}
