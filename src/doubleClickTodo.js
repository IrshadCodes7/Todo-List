import { latestProject } from "./getLatestClickedProject.js";
import { addHidden, removeHidden } from "./manageHidden.js";

import { parse, format } from "date-fns";
import { renderTodos } from "./renderTodos.js";

import { saveProjects } from "./storage.js";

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
    const descriptionClass = todoCard.querySelector(".discription");
    const showTime = todoCard.querySelector(".show-time");

    // 2. Add the "Active" classes
    todoCard.classList.add('todoClick');
    taskClass.classList.add('taskClick');
    titleClass.classList.add('titleClick');
    typeClass.classList.add('typeClick');
    utilityClass.classList.add('utilityClick');
    delClass.classList.add('delClick');

    // 3. Handle visibility
    removeHidden([priorityContainer, timeInput, descriptionClass]);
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
        addHidden([priorityContainer, timeInput, descriptionClass]);
        removeHidden([showTime]);

    }, { once: true });//ensure it only runs once

    // 5. Title Editing Logic (Only runs when expanded)
    titleClass.addEventListener('dblclick', function editTitle(e) {
        e.stopPropagation(); // Prevents the card's dblclick from firing again
        const oldTitle = titleClass.innerText;
        const input = document.createElement('input');
        input.type = 'text';
        input.value = oldTitle;
        input.className = 'edit-title-input'; // Style this in CSS

        // Swap text for input
        titleClass.innerHTML = '';
        titleClass.appendChild(input);
        input.focus();

        const save = () => {
            const newTitle = input.value.trim() || oldTitle;
            titleClass.innerText = newTitle;

            // Update data model here
            const todoId = todoCard.dataset.id;
            const project = latestProject;
            const todo = project.getTodo(todoId);
            todo.title = newTitle;
            saveProjects();
        };

        // Handle Enter/Blur
        input.addEventListener('keydown', (k) => {
            if (k.key === 'Enter') save();
            if (k.key === 'Escape') titleClass.innerText = oldTitle;
        });

        input.addEventListener('blur', save);
    }, { once: true }); // Ensure we only set up one edit listener per expansion

    // 6. Description Editing logic
    descriptionClass.addEventListener('dblclick', e => {
        e.stopPropagation(); // Prevents the card's dblclick from firing again

        const oldDescription = descriptionClass.innerText;
        const input = document.createElement('input');
        input.type = 'text';
        input.value = oldDescription;
        input.className = 'edit-description-input'; // Style this in CSS

        // Swap text for input
        descriptionClass.innerHTML = '';
        descriptionClass.appendChild(input);
        input.focus();

        const save = () => {
            const newDescription = input.value.trim() || oldDescription;
            descriptionClass.innerText = newDescription;

            // Update data model here
            const todoId = todoCard.dataset.id;
            const project = latestProject;
            const todo = project.getTodo(todoId);
            todo.description = newDescription;
            saveProjects();
        };

        // Handle Enter/Blur
        input.addEventListener('keydown', (k) => {
            if (k.key === 'Enter') save();
            if (k.key === 'Escape') descriptionClass.innerText = oldDescription;
        });

        input.addEventListener('blur', save);
    }, { once: true });

    //7 . Time 
    timeInput.addEventListener('change', e => {
        const rawTime = e.target.value;
        const formattedTime = format(parse(rawTime, 'HH:mm', new Date()), 'hh:mm a')
        showTime.innerText = formattedTime;
        //Upadate data modal
        const todoId = todoCard.dataset.id;
        const project = latestProject;
        const todo = project.getTodo(todoId);
        todo.dueTime = rawTime;
        //save 
        saveProjects();
    })

    todoCard.addEventListener('mouseleave', () => {
        renderTodos();
    }, { once: true });

    //8 . Priority
    const slider = todoCard.querySelector('.slider');

    // Change from 'change' to 'input' for smooth, real-time updates
    slider.addEventListener('input', e => {
        const priority = e.target.value;
        const displayValue = todoCard.querySelector('.display-value');

        // 1. Update text instantly
        displayValue.innerText = priority;

        // 2. Update color instantly (smooth transition)
        const color = getPriorityColor(priority);
        todoCard.style.backgroundColor = color;
    });

    // Use 'change' only for saving to data model (performance optimization)
    slider.addEventListener('change', e => {
        const todoId = todoCard.dataset.id;
        const todo = latestProject.getTodo(todoId);
        todo.priority = e.target.value;
        saveProjects();
    });
}

export function getPriorityColor(priority) {
    // 1. Define color mapping
    const colors = [
        "bisque",            // Priority 1-2 (Low)
        "rgba(236, 236, 105, 0.80)", // Priority 3-4
        "rgba(92, 228, 92, 0.80)",  // Priority 5-6
        "rgba(84, 84, 230, 0.80)",  // Priority 7-8
        "pink",              // Priority 9
        "rgba(243, 51, 83, 0.80)"   // Priority 10 (Critical)
    ];

    // 2. Pick color based on value 
    let colorIndex = Math.floor((priority) / 2);
    return colors[Math.min(colorIndex, 5)];
}
