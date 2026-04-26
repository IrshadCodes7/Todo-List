import {latestProject} from './getLatestClickedProject.js'
import { saveProjects } from './storage.js';
const todoContainer = document.getElementById('todo-container');

todoContainer.addEventListener('change',(e)=>{
    if(e.target.type === 'checkbox'){
        const todoCard = e.target.closest('.todo');
        const todoId = todoCard.dataset.id;
        const project = latestProject;
        const todo = project.getTodo(todoId);
        //update todo data object
        todo.isCompleted = e.target.checked;
        //Store
        saveProjects();
        //update UI
        todoCard.classList.toggle('completed',e.target.checked);
    }
})