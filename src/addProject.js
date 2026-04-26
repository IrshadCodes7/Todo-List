import {Project} from "./project.js";
import {renderProjects} from "./renderProjects.js";
import { projectManager } from "./projectManager.js";
import { saveProjects } from "./storage.js";
const projectContainer = document.getElementById("project-container");

projectContainer.addEventListener('click', e => {
    // Check if the clicked element (or its parent) is the "Add" button
    if (e.target.id === "addNewProject") {
        const project = new Project();
        projectManager.addNewProject(project);
        saveProjects();
        renderProjects();
    }
});
