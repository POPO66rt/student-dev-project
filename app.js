const form = document.querySelector("#task-form");
const titleInput = document.querySelector("#task-title");
const ownerInput = document.querySelector("#task-owner");
const list = document.querySelector("#task-list");
const emptyState = document.querySelector("#empty-state");
const count = document.querySelector("#task-count");
const clearDoneButton = document.querySelector("#clear-done");

let tasks = [];

function renderTasks() {
  list.innerHTML = "";
  emptyState.hidden = tasks.length > 0;
  const remaining = tasks.filter(task => !task.done).length;
  count.textContent = `${remaining} tâche${remaining > 1 ? "s" : ""} restante${remaining > 1 ? "s" : ""}`;

  tasks.forEach(task => {
    const item = document.createElement("li");
    item.className = `task${task.done ? " done" : ""}`;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.done;
    checkbox.setAttribute("aria-label", `Marquer ${task.title} comme terminée`);
    checkbox.addEventListener("change", () => {
      task.done = checkbox.checked;
      renderTasks();
    });

    const main = document.createElement("div");
    main.className = "task-main";
    const title = document.createElement("span");
    title.className = "task-title";
    title.textContent = task.title;
    main.append(title);

    if (task.owner) {
      const owner = document.createElement("span");
      owner.className = "task-owner";
      owner.textContent = `Responsable : ${task.owner}`;
      main.append(owner);
    }

    const remove = document.createElement("button");
    remove.className = "delete";
    remove.type = "button";
    remove.textContent = "Supprimer";
    remove.setAttribute("aria-label", `Supprimer ${task.title}`);
    remove.addEventListener("click", () => {
      tasks = tasks.filter(candidate => candidate.id !== task.id);
      renderTasks();
    });

    item.append(checkbox, main, remove);
    list.append(item);
  });
}

form.addEventListener("submit", event => {
  event.preventDefault();
  const title = titleInput.value.trim();
  if (!title) return;

  tasks.push({
    id: `${Date.now()}-${Math.random()}`,
    title,
    owner: ownerInput.value.trim(),
    done: false
  });

  form.reset();
  titleInput.focus();
  renderTasks();
});

clearDoneButton.addEventListener("click", () => {
  tasks = tasks.filter(task => !task.done);
  renderTasks();
});

renderTasks();
