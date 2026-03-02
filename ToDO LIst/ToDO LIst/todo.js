const taskInput = document.getElementById('taskInput');
const searchInput = document.getElementById('searchInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');
const totalCountDisplay = document.getElementById('totalCount');
const completedCountDisplay = document.getElementById('completedCount');
const clearAllBtn = document.getElementById('clearAllBtn');

let totalTasks = 0;
let completedTasks = 0;

function updateAnalytics() {
    totalCountDisplay.textContent = totalTasks;
    completedCountDisplay.textContent = completedTasks;
}

function createNewTask() {
    const taskContent = taskInput.value.trim();
    if (taskContent === '') return;

    totalTasks++;
    updateAnalytics();

    const listItem = document.createElement('li');
    listItem.className = 'task-item';

    const textSpan = document.createElement('span');
    textSpan.className = 'task-text';
    textSpan.textContent = taskContent;
    
    let isDone = false;
    textSpan.addEventListener('click', () => {
        if (listItem.querySelector('.edit-input')) return; 

        isDone = !isDone;
        listItem.classList.toggle('completed');
        
        if (isDone) {
            completedTasks++;
        } else {
            completedTasks--;
        }
        updateAnalytics();
    });

    const actionsContainer = document.createElement('div');
    actionsContainer.className = 'task-actions';

    const editBtn = document.createElement('button');
    editBtn.textContent = 'Edit';
    editBtn.className = 'btn-edit';
    
    editBtn.addEventListener('click', () => {
        if (editBtn.textContent === 'Edit') {
            const currentText = textSpan.textContent;
            const editInputField = document.createElement('input');
            editInputField.type = 'text';
            editInputField.value = currentText;
            editInputField.className = 'edit-input';

            listItem.insertBefore(editInputField, textSpan);
            listItem.removeChild(textSpan);
            editBtn.textContent = 'Save';
            editInputField.focus();

            editInputField.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') editBtn.click();
            });
        } else {
            const editInputField = listItem.querySelector('.edit-input');
            const newText = editInputField.value.trim();
            
            if (newText) {
                textSpan.textContent = newText;
            }
            
            listItem.insertBefore(textSpan, editInputField);
            listItem.removeChild(editInputField);
            editBtn.textContent = 'Edit';
            
            // Re-trigger the search filter just in case the edited text no longer matches the search box
            filterTasks();
        }
    });

    const removeBtn = document.createElement('button');
    removeBtn.textContent = 'Remove';
    removeBtn.className = 'btn-remove';
    
    removeBtn.addEventListener('click', () => {
        listItem.remove();
        totalTasks--;
        if (listItem.classList.contains('completed')) {
            completedTasks--;
        }
        updateAnalytics();
    });

    actionsContainer.appendChild(editBtn);
    actionsContainer.appendChild(removeBtn);

    listItem.appendChild(textSpan);
    listItem.appendChild(actionsContainer);
    taskList.appendChild(listItem);

    taskInput.value = '';
    
    // Ensure new tasks respect the current search filter
    filterTasks();
}

addBtn.addEventListener('click', createNewTask);

taskInput.addEventListener('keypress', (event) => {
    if (event.key === 'Enter') {
        createNewTask();
    }
});

// Real-time Search Filter Logic
function filterTasks() {
    const searchTerm = searchInput.value.toLowerCase();
    const tasks = document.querySelectorAll('.task-item');
    
    tasks.forEach(task => {
        const textElement = task.querySelector('.task-text');
        const editElement = task.querySelector('.edit-input');
        
        // Check text depending on whether it's currently being edited or not
        const textToCheck = textElement ? textElement.textContent.toLowerCase() : (editElement ? editElement.value.toLowerCase() : '');
        
        if (textToCheck.includes(searchTerm)) {
            task.style.display = 'flex';
        } else {
            task.style.display = 'none';
        }
    });
}

searchInput.addEventListener('input', filterTasks);

clearAllBtn.addEventListener('click', () => {
    if (totalTasks === 0) return;
    
    if (confirm('Are you sure you want to clear the entire task board?')) {
        taskList.innerHTML = ''; 
        totalTasks = 0;
        completedTasks = 0;
        updateAnalytics();
    }
});