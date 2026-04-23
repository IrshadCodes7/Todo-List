import {Todo} from "./todo.js"
document.querySelector("#addBtn").addEventListener('click',e=>{
    alert("add todo")
    // const project = getProject();
    const todo =  new Todo(project.name);
    project.addNewtodo(todo);
})