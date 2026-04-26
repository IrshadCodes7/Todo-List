import {renderProjects} from "./renderProjects.js";
import { projectManager } from "./projectManager.js";
import { saveProjects } from "./storage.js";
const projectContainer = document.getElementById("project-container");

projectContainer.addEventListener('click',e=>{

    if(e.target.classList.contains("del-project")){
        const projectCart = e.target.closest(".project");
        if(projectCart){
            const projectId = projectCart.dataset.id;
            projectManager.deleteProject(projectId);
            saveProjects();
            renderProjects();
        }
        
        return;
    }
})