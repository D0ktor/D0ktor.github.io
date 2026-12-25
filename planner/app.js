const KEY = 'planner.tasks.v1';
const form = document.querySelector('#task-form');
const input = document.querySelector('#task-input');
const list = document.querySelector('#tasks');
const notice = document.querySelector('#notice');
let tasks = [];
let filter = 'all';
try {
  const saved = JSON.parse(localStorage.getItem(KEY) || '[]');
  if (Array.isArray(saved)) tasks = saved.filter(t => t && typeof t.id === 'string' && typeof t.text === 'string' && typeof t.done === 'boolean');
} catch { notice.textContent = 'Не удалось прочитать сохранённые задачи.'; }
function save(message) {
  try { localStorage.setItem(KEY, JSON.stringify(tasks)); notice.textContent = message; }
  catch { notice.textContent = 'Хранилище недоступно. Изменения сохранятся только до закрытия страницы.'; }
}
function render() {
  list.replaceChildren();
  const done = tasks.filter(t => t.done).length;
  const percent = tasks.length ? Math.round(done / tasks.length * 100) : 0;
  document.querySelector('#count').textContent = done + ' из ' + tasks.length;
  document.querySelector('#bar').style.width = percent + '%';
  document.querySelector('.track').setAttribute('aria-valuenow', String(percent));
  const visible = tasks.filter(t => filter === 'all' || (filter === 'done' ? t.done : !t.done));
  document.querySelector('#empty').hidden = visible.length > 0;
  document.querySelector('#empty').textContent = tasks.length ? 'В этом фильтре пока нет задач.' : 'Пока нет задач. Добавьте первую выше.';
  for (const task of visible) {
    const row = document.createElement('li');
    row.className = 'task' + (task.done ? ' done' : '');
    const label = document.createElement('label');
    const check = document.createElement('input');
    check.type = 'checkbox'; check.checked = task.done;
    const title = document.createElement('span'); title.textContent = task.text;
    check.addEventListener('change', () => {
      task.done = check.checked; save(task.done ? 'Задача выполнена' : 'Задача возвращена'); render();
      list.querySelector('[data-id="' + task.id + '"] input')?.focus();
    });
    row.dataset.id = task.id;
    label.append(check, title);
    const del = document.createElement('button'); del.type = 'button'; del.className = 'delete'; del.textContent = 'Удалить';
    del.setAttribute('aria-label', 'Удалить задачу: ' + task.text);
    del.addEventListener('click', () => { tasks = tasks.filter(t => t.id !== task.id); save('Задача удалена'); render(); input.focus(); });
    row.append(label, del); list.append(row);
  }
}
form.addEventListener('submit', e => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) { input.setCustomValidity('Введите текст задачи'); input.reportValidity(); return; }
  tasks.unshift({id: crypto.randomUUID(), text, done:false});
  input.value = ''; filter = 'all'; updateFilters(); save('Задача добавлена'); render(); input.focus();
});
input.addEventListener('input', () => input.setCustomValidity(''));
function updateFilters() {
  document.querySelectorAll('[data-filter]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.filter === filter)));
}
document.querySelectorAll('[data-filter]').forEach(b => b.addEventListener('click', () => {
  filter = b.dataset.filter; updateFilters(); render();
}));
window.addEventListener('storage', e => {
  if (e.key !== KEY) return;
  try { const next = JSON.parse(e.newValue || '[]'); if (Array.isArray(next)) {tasks = next.filter(t => t && typeof t.id === 'string' && typeof t.text === 'string' && typeof t.done === 'boolean'); render();} } catch {}
});
render();

