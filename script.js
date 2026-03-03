const modal = document.getElementById('modal-overlay');
const openModalBtn = document.getElementById('open-modal-btn');
const closeModalBtn = document.getElementById('close-btn');
const saveBtn = document.getElementById('save-btn');

const taskTitleInput = document.getElementById('task-title');
const taskDescInput = document.getElementById('task-desc');

const todoContainer = document.querySelector('#div-1 .items-container');

openModalBtn.addEventListener("click", () => {
    modal.classList.remove("hidden");
    taskTitleInput.focus();
});

const hideModal = () => {
    modal.classList.add("hidden");
    taskTitleInput.value = "";
    taskDescInput.value = "";
};

closeModalBtn.addEventListener("click", hideModal);

window.addEventListener("click", (e) => {
    if (e.target === modal) {
        hideModal();
    }
});

function updateCounters() {
    const zones = ['div-1', 'div-2', 'div-3'];
    
    zones.forEach(id => {
        const count = document.querySelectorAll(`#${id} .task-card`).length;
        
        const counterSpan = document.getElementById(`count-${id}`);
        if (counterSpan) {
            counterSpan.innerText = count;
        }
    });
}

function createTaskCard(title, desc, container) {
    if (!container) return;

    const taskCard = document.createElement('div');
    taskCard.classList.add('task-card');
    taskCard.setAttribute('draggable', 'true');

    taskCard.innerHTML = `
        <button class="delete-btn">x</button>
        <h4>${title}</h4>
        <p>${desc}</p>
    `;

    taskCard.querySelector('.delete-btn').addEventListener('click', () => {
        taskCard.remove();
        saveToLocalStorage();
        updateCounters();
    });

    container.appendChild(taskCard);
}

saveBtn.addEventListener('click', () => {
    const titleValue = taskTitleInput.value.trim();
    const descValue = taskDescInput.value.trim();
    
    const todoContainer = document.querySelector('#div-1 .items-container');

    if (titleValue !== "") {
        createTaskCard(titleValue, descValue, todoContainer);
        saveToLocalStorage();
        updateCounters();
        hideModal();
    } else {
        alert("At least enter a Title for the task!");
    }
});

let draggedTask = null;

document.addEventListener('dragstart', (e) => {
    if (e.target.classList.contains('task-card')) {
        draggedTask = e.target;
        e.target.style.opacity = '0.4';
    }
});

document.addEventListener('dragend', (e) => {
    if (e.target.classList.contains('task-card')) {
        e.target.style.opacity = '1';
        draggedTask = null;
    }
});

const dropZones = document.querySelectorAll('.drop-zone');

dropZones.forEach(zone => {
    zone.addEventListener("dragover", (e) => {
        e.preventDefault();
        zone.classList.add("drag-over");
    });

    zone.addEventListener("dragleave", () => {
        zone.classList.remove("drag-over");
    });

    zone.addEventListener('drop', (e) => {
        e.preventDefault();
        zone.classList.remove("drag-over");
        
        const targetContainer = zone.querySelector('.items-container');
        
        if (draggedTask && targetContainer) {
            targetContainer.appendChild(draggedTask);
            saveToLocalStorage();
            updateCounters();
        }
    });
});

function saveToLocalStorage() {
    const data = {
        'div-1': Array.from(document.querySelectorAll('#div-1 .task-card')).map(card => ({
            title: card.querySelector('h4').innerText,
            desc: card.querySelector('p').innerText
        })),
        'div-2': Array.from(document.querySelectorAll('#div-2 .task-card')).map(card => ({
            title: card.querySelector('h4').innerText,
            desc: card.querySelector('p').innerText
        })),
        'div-3': Array.from(document.querySelectorAll('#div-3 .task-card')).map(card => ({
            title: card.querySelector('h4').innerText,
            desc: card.querySelector('p').innerText
        }))
    };
    localStorage.setItem('kanbanBoardData', JSON.stringify(data));
    console.log("Kanban Saved:", data);
}
updateCounters();


function loadFromLocalStorage() {
    const savedData = JSON.parse(localStorage.getItem('kanbanBoardData'));
    console.log("Loading Kanban:", savedData);
    
    if (savedData) {
        Object.keys(savedData).forEach((divId) => {
            const container = document.querySelector(`#${divId} .items-container`);
            if (container) {
                savedData[divId].forEach(task => {
                    createTaskCard(task.title, task.desc, container);
                });
            }
        });
    }
    updateCounters();
}

document.addEventListener('DOMContentLoaded', () => {
    loadFromLocalStorage();
});
