import "./styles.css";
//Logic Modules
import {Todo} from "./todo.js";
import {Project} from "./project.js";
import { projectManager } from "./projectManager.js";

//UI Modules
import { renderTodos } from "./renderTodos.js";
import { doubleClickTodo } from "./doubleClickTodo.js";
import {latestProject} from "./getLatestClickedProject.js"
//Storage Module
import {addStoredProjects,saveProjects} from './storage.js';
//Independent module
import "./addTodo.js";
import "./addProject.js";
import "./doubleClickProject.js"
import "./deleteProject.js"
import "./delTodo.js"
import { renderProjects } from "./renderProjects.js";
import "./showDate.js";
import "./checkbox.js";


renderProjects();
renderTodos();
