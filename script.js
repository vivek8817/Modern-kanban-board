console.log("Modern Kanban Board");


const todo = document.querySelector("#todo");
const inProgress = document.querySelector("#progress");
const done = document.querySelector("#done");
let dragElement = null;

console.log(todo, inProgress,done );


const tasks = document.querySelectorAll(".task");


tasks.forEach(task => {
    task.addEventListener("drag",(e)=> {
        // console.log("dragging:", e);
        dragElement = task;
    })
})

function addDragEvent(column) {
    column.addEventListener("dragover", (e) => {
        e.preventDefault();
        column.classList.add("hover-over");
    })

    column.addEventListener("dragleave", (e) => {
        e.preventDefault();
        column.classList.remove("hover-over");
    })

    column.addEventListener("drag", (e) => {
        e.preventDefault();
    })

    column.addEventListener("drop", (e) => {
        e.preventDefault();
        console.log("dropped:",dragElement,column);

        column.appendChild(dragElement);
        column.classList.remove("hover-over");
        
    })
}

addDragEvent(todo);
addDragEvent(inProgress);
addDragEvent(done);