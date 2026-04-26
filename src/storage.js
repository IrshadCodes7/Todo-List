import { Project } from './project.js';
import { projectManager } from './projectManager.js'
import { Todo } from './todo.js';
export function addStoredProjects() {
    const storedProjects = JSON.parse(localStorage.getItem("todo"));
    if (storedProjects != null) {
        storedProjects.forEach(storedProject => {
            const project = new Project(storedProject._name);
            const storedTodos = storedProject._todos;
            storedTodos.forEach(storedTodo => {
                const todo = new Todo(storedTodo._title, storedTodo._description, storedTodo._dueTime,
                    storedTodo._priority, storedTodo._projectName
                );
                todo.isCompleted = storedTodo._isCompleted;
                project.addNewTodo(todo);
            });
            projectManager.addNewProject(project);
        });
    }
}

export function saveProjects() {
    const projects = projectManager.projects;
    try {
        localStorage.setItem('todo', JSON.stringify(projects));
    }
    catch (e) {
        console.log(e);
    }
}

