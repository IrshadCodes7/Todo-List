class ProjectManager {
    constructor() {
        this._projects = [];
    }
    addNewProject(project) {
        this._projects.push(project);
    }
    get projects() {
        return this._projects;
    }

    deleteProject(projectId) {
        const n = this._projects.length;
        for (let i = 0; i < n; i++) {
            const project = this._projects[i];
            if (project.id == projectId) {
                if (!project.todos.length > 0) {
                    alert(`${project.name} is not empty`);
                    return;
                }
                this._projects.splice(i, 1);
                break;
            }
        }
    }
    updateName(id, name) {
        const project = this._projects.find(p => p.id == id);
        if (project) {
            project.name = name;
        }
        else {
            console.error("Error: Project ID not found");
        }
    }
}

export const projectManager = new ProjectManager();

