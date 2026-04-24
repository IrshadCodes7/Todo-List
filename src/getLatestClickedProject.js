import { projectManager } from "./projectManager.js"
import { renderTodos } from "./renderTodos.js";

const projectContainer = document.getElementById("project-container");
let latestProject = projectManager.projects[0];
projectContainer.addEventListener('click', e => {
    if (e.target.classList.contains("project")) {
        const projectId = e.target.dataset.id;
        const project = projectManager.getProject(projectId);
        latestProject = project;
        renderTodos(latestProject.todos,document.getElementById("todo-container"));
    }
})
export { latestProject };