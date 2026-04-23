export function renderProject(project,projectContainer){
    if(!projectContainer || !project)return;
    const html = `<button class="project" data-id="${project.id}">
                    <span class="del-project">X</span>
                    <p>${project.name}</p>
                  </button>`;
                  
    projectContainer.insertAdjacentHTML('afterbegin',html);
}

