class ProjectManager{
    constructor(){
        this._projects = [];
    }
    addNewProject(project){
        this._projects.push(project);
    }
    get projects(){
        return this._projects;
    }

    deleteProject(projectId){
        const n = this._projects.length;
        for(let i = 0; i < n; i++){
            const project = this._projects[i];
            if(project.id == projectId){
                if(!project.todos.isEmpty()){
                    alert(`${project.name} is not empty`);
                }
                this._projects.splice(i, 1);
                break;
            }
        }
    }
}

export const projectManager = new ProjectManager();

