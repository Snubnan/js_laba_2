
const classNames = {
  TODO_ITEM: 'todo-container',
  TODO_CHECKBOX: 'todo-checkbox',
  TODO_TEXT: 'todo-text',
  TODO_DELETE: 'todo-delete',
};


const list = document.getElementById('todo-list');
const itemCountSpan = document.getElementById('item-count');
const uncheckedCountSpan = document.getElementById('unchecked-count');

let itemCount = 0;
let uncheckedCount = 0;

function updateCounters() {
  itemCountSpan.textContent = itemCount;
  uncheckedCountSpan.textContent = uncheckedCount;
}

function createTodoElement(text) {
  const li = document.createElement('li');
  li.className = classNames.TODO_ITEM;

  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.className = classNames.TODO_CHECKBOX;

  checkbox.addEventListener('change', () => {
    if (checkbox.checked) {
      uncheckedCount--;
    } else {
      uncheckedCount++;
    }
    updateCounters();
  });

  const span = document.createElement('span');
  span.className = classNames.TODO_TEXT;
  span.textContent = text;

  const deleteBtn = document.createElement('button');
  deleteBtn.className = classNames.TODO_DELETE;
  deleteBtn.textContent = 'X';

  deleteBtn.addEventListener('click', () => {

    if (!checkbox.checked) {
      uncheckedCount--;
    }
    itemCount--;
    list.removeChild(li);
    updateCounters();
  });

  li.appendChild(checkbox);
  li.appendChild(span);
  li.appendChild(deleteBtn);

  return li;
}


function newTodo() {
  const text = prompt('Введіть текст нового TODO:');
  if (!text) {
    return;
  }

  const todoElement = createTodoElement(text);
  list.appendChild(todoElement);

  itemCount++;
  uncheckedCount++;
  updateCounters();
}
