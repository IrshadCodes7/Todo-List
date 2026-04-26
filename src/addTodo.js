import {Todo} from "./todo.js"
import { latestProject } from "./getLatestClickedProject.js";
import { renderTodos } from "./renderTodos.js";
import { saveProjects } from "./storage.js";

import {parse,format} from 'date-fns';

document.querySelector("#addBtn").addEventListener('click',e=>{
    const todo =  new Todo();
    const now = new Date();
    const formattedTime = format(now,'HH:mm');
    todo.dueTime = formattedTime;
    todo.projectName = latestProject.name;
    latestProject.addNewTodo(todo);
    renderTodos();
    saveProjects();
})