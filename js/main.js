const todoInput = document.querySelector('.todo__input');
const todoBtn = document.querySelector('.todo__btn');
const todoList = document.querySelector('.todo__list');

todoBtn.addEventListener('click', function() {
    addTask();
})

function addTask() {
    if (todoInput.value === '') {
        alert('Нужно ввести текст.')
    } else {
        let li = document.createElement('li');
        li.innerHTML = todoInput.value;
        todoList.appendChild(li);
        let span = document.createElement('span');
        span.innerHTML = '\u00d7';
        li.appendChild(span);
    }

    todoInput.value = '';
    saveData()
}

todoInput.addEventListener('keydown', function(e) {
    if (e.key === 'Enter') {
        addTask();
    }
})

todoList.addEventListener('click', function(e) {
    if (e.target.tagName === 'LI') {
        e.target.classList.toggle('checked');
        saveData()
    } else if (e.target.tagName === 'SPAN') {
        e.target.parentElement.remove();
        saveData()
    }
})

function saveData() {
    localStorage.setItem('data', todoList.innerHTML)
}

function showData() {
    todoList.innerHTML = localStorage.getItem('data')
}

showData();

function updateInputText() {
    const width = window.innerWidth;

    if (width <= 390) {
        todoInput.placeholder = '';
    } else if (width <= 500) {
        todoInput.placeholder = 'Напишите задачу';
    }
}

updateInputText();