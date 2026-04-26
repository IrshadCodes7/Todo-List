import {projectManager} from "./projectManager.js";
import { renderTodos } from "./renderTodos.js";

const projectContainer = document.getElementById('project-container');
projectContainer.addEventListener('dblclick', e => {
    let isSaved = false;
    const projectCard = e.target.closest(".project");
    if (!projectCard || projectCard.id === 'default-project') return;

    // 1. Target specifically the <p> tag containing the name
    const nameParagraph = projectCard.querySelector("p");
    const oldName = nameParagraph.innerText;

    // 2. Create the input field
    const input = document.createElement('input');
    input.type = 'text';
    input.value = oldName;
    input.className = 'edit-input'; // Style this in CSS

    // 3. Replace the <p> text with the input, leaving the rest of the button alone
    nameParagraph.innerHTML = '';
    nameParagraph.appendChild(input);
    input.focus();

    const save = () => {
        if(isSaved)return;
        isSaved = true;
        const newName = input.value.trim() || oldName;
        nameParagraph.innerText = newName;
        projectManager.updateName(projectCard.dataset.id, newName);
        const todos = projectManager.getProject(projectCard.dataset.id).todos;
        updateProjectNameInTodos(newName,todos);
    };

    // 4. Handle Save/Cancel
    input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') save();
        if (e.key === 'Escape') nameParagraph.innerText = oldName;
    });

    input.addEventListener('blur', ()=>save());
});

function updateProjectNameInTodos(name,todos){
    todos.forEach(todo=>{
        todo.projectName = name;
    });
    renderTodos();
}
