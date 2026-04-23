export function renderProjects(projects, projectContainer) {
    if (!projectContainer || !projects) return;
    projectContainer.innerHTML = `
            <button class="project" id="default-project">
                <p>All Tasks</p>
            </button>`;
    projects.forEach(project => {
        projectContainer.innerHTML += `
            <button class="project" data-id="${project.id}">
                <span class="del-project">X</span>
                <p>${project.name}</p>
            </button>`;
    })
    projectContainer.innerHTML += `<button id="addNewProject">+</button>`;
}

