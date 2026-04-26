export class Todo{
    constructor(title="Add your title", description="Add description", dueTime, priority=1,projectName){
        this._title = title;
        this._description = description;
        this._dueTime = dueTime;
        this._priority = priority;
        this._isCompleted = false;
        this._id = crypto.randomUUID();
        this._projectName = projectName;
    }
    
    set title(value){
        this._title = value;
    }
    get title(){
        return this._title;
    }

    set description(value){
        this._description = value;
    }
    get description(){
        return this._description;
    }

    set dueTime(value){
        this._dueTime = value;
    }
    get dueTime(){
        return this._dueTime;
    }

    set priority(value){
        this._priority = value;
    }
    get priority(){
        return this._priority;
    }

    get isCompleted(){
        return this._isCompleted;
    }
    set isCompleted(value){
        this._isCompleted = value;
    }
    get id(){
        return this._id;
    }
    get projectName(){
        return this._projectName;
    }
    set projectName(projectName){
        this._projectName = projectName;
    }
}
