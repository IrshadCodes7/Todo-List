import {Project} from "./project.js";
import {renderProject} from "./renderProject.js";
import { projectManager } from "./projectManager.js";
document.getElementById("addNewProject").addEventListener('click',e=>{
    
    const projectContainer = document.getElementById("project-container");
    const project = new Project();
    projectManager.addNewProject(project);
    renderProject(project,projectContainer);
})