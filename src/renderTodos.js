export function renderTodos(todos, todoContainer) {
    if (!todoContainer) return;
    todoContainer.innerHTML = "";
    todos.forEach(todo => {
         const completed = todo.isCompleted ? 'completed' : '';
         todoContainer.innerHTML  += `
            <div class="todo ${completed}" data-id=${todo.id}>
                <section class="time">
                    <p class="show-time">12:00 PM</p>
                    <input type="time" class="time-input hidden" value="12:00">
                </section>
                <section class="task ">
                    <h2 class="title">${todo.title}</h2>
                    <p class="discription hidden">${todo.description}</p>
                    <p class="type">${todo.project}</p>
                    <div class="priority-container hidden">
                        <div id="val-box" class="display-value">${todo.priority}</div>
                        <input type="range" min="1" max="10" value="1" class="slider">
                    </div>
                </section>
                <section class="utility">
                    <input type="checkbox" class="check">
                    <button class="del">&#128465;del</button>
                </section>
            </div>
            `
    })
}