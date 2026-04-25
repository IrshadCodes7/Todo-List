import { latestProject } from "./getLatestClickedProject.js";
import { renderTodos } from "./renderTodos.js";

const todoContainer = document.getElementById('todo-container');

todoContainer.addEventListener('click',e=>{
    
    if(e.target.classList.contains('del')){
        const todoId = e.target.closest('.todo').dataset.id;
        const project = latestProject;
        project.deleteTodo(todoId);
        renderTodos(project.todos,todoContainer);
    }
})
