import {Project} from "./project.js";
import {renderProject} from "./renderProject.js";
document.getElementById("addNewProject").addEventListener('click',e=>{
    console.log("addProject");
    const projectContainer = document.getElementById("project-container");
    const project = new Project();
    renderProject(project,projectContainer);
})