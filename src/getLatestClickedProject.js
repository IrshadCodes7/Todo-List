import { projectManager } from "./projectManager.js"
import { renderTodos } from "./renderTodos.js";

const projectContainer = document.getElementById("project-container");
let latestProject = projectManager.projects[0];
projectContainer.addEventListener('click', e => {
    const clickedCard = e.target.closest(".project");

    if (clickedCard) {

        const previousActive = projectContainer.querySelector(".latest-project");
        if(previousActive)
            previousActive.classList.remove("latest-project");
        
        clickedCard.classList.add("latest-project");
        
        const projectId = clickedCard.dataset.id;
        latestProject = projectManager.getProject(projectId);
        renderTodos();
    }
})
export { latestProject};