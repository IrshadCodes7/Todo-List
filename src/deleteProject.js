import {renderProjects} from "./renderProjects.js";
import { projectManager } from "./projectManager.js";
const projectContainer = document.getElementById("project-container");

projectContainer.addEventListener('click',e=>{
    console.log(e.target);
    if(e.target.classList.contains("del-project")){
        const projectCart = e.target.closest(".project");
        if(projectCart){
            const projectId = projectCart.dataset.id;
            projectManager.deleteProject(projectId);
            renderProjects(projectManager.projects,projectContainer);
        }
        
        return;
    }
})