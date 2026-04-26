import { getPriorityColor } from "./doubleClickTodo.js";
import { parse,format } from "date-fns";
import { latestProject } from "./getLatestClickedProject.js";
const todoContainer = document.getElementById("todo-container");
export function renderTodos() {
    if (!todoContainer) return;
    const todos = latestProject.getTodosSortedByTime();
    todoContainer.innerHTML = "";
    todos.forEach(todo => {
        let formattedTime = "";
        try{
            const parseTime = parse(todo.dueTime,'HH:mm',new Date());
            formattedTime = format(parseTime,'hh:mm a');
        }catch(e){
            console.error(e);
            formattedTime = "12:00 PM";
        }
         const completedClass = todo.isCompleted ? 'completed' : '';
         const checkedAttribute = todo.isCompleted ? 'checked' : '';
         todoContainer.innerHTML  += `
            <div class="todo ${completedClass}" data-id="${todo.id}" 
                style="background-color:${getPriorityColor(todo.priority)}">
                <section class="time">
                    <p class="show-time">${formattedTime}</p>
                    <input type="time" class="time-input hidden" value="${todo.dueTime}">
                </section>
                <section class="task ">
                    <h2 class="title">${todo.title}</h2>
                    <p class="discription hidden">${todo.description}</p>
                    <p class="type">${todo.projectName}</p>
                    <div class="priority-container hidden">
                        <div id="val-box" class="display-value">${todo.priority}</div>
                        <input type="range" min="1" max="10" value="1" class="slider">
                    </div>
                </section>
                <section class="utility">
                    <input type="checkbox" ${checkedAttribute} class="check">
                    <button class="del">&#128465;del</button>
                </section>
            </div>
            `
    })
}