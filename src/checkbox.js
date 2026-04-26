import {latestProject} from './getLatestClickedProject.js'

const todoContainer = document.getElementById('todo-container');

todoContainer.addEventListener('change',(e)=>{
    if(e.target.type === 'checkbox'){
        const todoCard = e.target.closest('.todo');
        const todoId = todoCard.dataset.id;
        const project = latestProject;
        const todo = project.getTodo(todoId);
        //update todo data object
        todo.isCompleted = e.target.checked;

        //update UI
        todoCard.classList.toggle('completed',e.target.checked);
    }
})