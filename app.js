// Simple task manager using localStorage
const form = document.getElementById('taskForm');
const input = document.getElementById('taskInput');
const tasksUl = document.getElementById('tasks');

let tasks = JSON.parse(localStorage.getItem('tasks') || '[]');

function save() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function render() {
  tasksUl.innerHTML = '';
  tasks.forEach(task => {
    const li = document.createElement('li');
    li.className = 'task-item';

    const left = document.createElement('div');
    left.className = 'task-left';

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = task.completed;
    checkbox.addEventListener('change', () => {
      task.completed = checkbox.checked;
      save();
      render();
    });

    const title = document.createElement('span');
    title.className = 'task-title' + (task.completed ? ' completed' : '');
    title.innerText = task.text;

    left.appendChild(checkbox);
    left.appendChild(title);

    const actions = document.createElement('div');
    actions.className = 'task-actions';

    const editBtn = document.createElement('button');
    editBtn.innerText = 'Edit';
    editBtn.addEventListener('click', () => {
      const newText = prompt('Edit task', task.text);
      if (newText !== null && newText.trim() !== '') {
        task.text = newText.trim();
        save();
        render();
      }
    });

    const delBtn = document.createElement('button');
    delBtn.innerText = 'Delete';
    delBtn.addEventListener('click', () => {
      tasks = tasks.filter(t => t.id !== task.id);
      save();
      render();
    });

    actions.appendChild(editBtn);
    actions.appendChild(delBtn);

    li.appendChild(left);
    li.appendChild(actions);
    tasksUl.appendChild(li);
  });
}

form.addEventListener('submit', e => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  const newTask = { id: Date.now(), text, completed: false };
  tasks.push(newTask);
  save();
  render();
  input.value = '';
});

render();
