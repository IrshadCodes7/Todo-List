import { projectManager } from "./projectManager.js";

const projectContainer = document.getElementById("project-container")
export function renderProjects() {
    const projects = projectManager.projects;
    if (!projectContainer || !projects) return;
    const n = projects.length;
    const project = projects[0];
    projectContainer.innerHTML = `
            <button class="project" id="default-project" data-id=${project.id}>
                <p>Tasks</p>
            </button>`;
    for (let i = 1; i < n; i++) {
        const project = projects[i];
        projectContainer.innerHTML += `
            <button class="project" data-id="${project.id}">
                <span class="del-project">X</span>
                <p>${project.name}</p>
            </button>`;
    }
    projectContainer.innerHTML += `<button id="addNewProject">+</button>`;
    document.getElementById('default-project').classList.add("latest-project")
}