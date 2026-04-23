import { addHidden, removeHidden } from "./manageHidden.js";

document.querySelector("#todo-container").addEventListener('dblclick', e => {
    //Find the specific .todo card that was clicked
    const todoCard = e.target.closest(".todo");

    // Only run if a todo card was actually clicked
    if (todoCard) 
        doubleClickTodo(todoCard);

});

function doubleClickTodo(todoCard) {
    // 1. Select internal elements relative to the clicked card
    const taskClass = todoCard.querySelector(".task");
    const titleClass = todoCard.querySelector(".title");
    const typeClass = todoCard.querySelector(".type");
    const utilityClass = todoCard.querySelector(".utility");
    const delClass = todoCard.querySelector(".del");
    const priorityContainer = todoCard.querySelector(".priority-container");
    const timeInput = todoCard.querySelector(".time-input");
    const discriptionClass = todoCard.querySelector(".discription");
    const showTime = todoCard.querySelector(".show-time");

    // 2. Add the "Active" classes
    todoCard.classList.add('todoClick');
    taskClass.classList.add('taskClick');
    titleClass.classList.add('titleClick');
    typeClass.classList.add('typeClick');
    utilityClass.classList.add('utilityClick');
    delClass.classList.add('delClick');

    // 3. Handle visibility
    removeHidden([priorityContainer, timeInput, discriptionClass]);
    addHidden([showTime]);

    // 4. Reset logic: Remove classes when mouse leaves the card
    todoCard.addEventListener('mouseleave', function reset() {
        // Remove styling classes
        todoCard.classList.remove('todoClick');
        taskClass.classList.remove('taskClick');
        titleClass.classList.remove('titleClick');
        typeClass.classList.remove('typeClick');
        utilityClass.classList.remove('utilityClick');
        delClass.classList.remove('delClick');

        // Reset visibility
        addHidden([priorityContainer, timeInput, discriptionClass]);
        removeHidden([showTime]);

    }, { once: true });//ensure it only runs once
}
