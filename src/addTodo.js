import {Todo} from "./todo.js"
import { latestProject } from "./getLatestClickedProject.js";
import { renderTodos } from "./renderTodos.js";


document.querySelector("#addBtn").addEventListener('click',e=>{
    const todo =  new Todo();
    todo.project = latestProject.name;
    latestProject.addNewTodo(todo);
    renderTodos(latestProject.todos,document.getElementById("todo-container"));
})