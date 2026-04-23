import "./styles.css";
//Logic Modules
import {Todo} from "./todo.js";
import {Project} from "./project.js";
import { ProjectManager } from "./projectManager.js";
//UI Modules
import { renderTodo } from "./renderTodo.js";
import { doubleClickTodo } from "./doubleClickTodo.js";
//Independent module
import "./addTodo.js";
import "./addProject.js";

const todo1 = new Todo("Drink Water","This is very healty activity","12:40 PM",5,"health");
const todo2 = new Todo("Do code","This is very healty activity","12:40 PM",5,"health");

renderTodo(todo1,document.getElementById("todo-container"));
renderTodo(todo2,document.getElementById("todo-container"));




