export function renderProject(project,projectContainer){
    console.log(projectContainer);
    if(!projectContainer || !project)return;
    const html = `<button class="project">
                    <span class="del-project">X</span>
                    <p>${project.name}</p>
                  </button>`;
                  
    projectContainer.insertAdjacentHTML('afterbegin',html);
}