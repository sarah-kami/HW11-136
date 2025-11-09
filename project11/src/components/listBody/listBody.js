import { El } from "../../utils/el";

export function ListBody() {
  return El({
    element: "div",
    className: "w-screen h-96",
    children: [
      El({
        element: "div",
        className:
          "flex w-full items-center justify-between border-b border-gray-300 h-16 px-4 gap-4",
        children: [
          El({ element: "p", className: "flex-1", innerText: "Task Name" }),
          El({ element: "p", className: "flex-1", innerText: "Priority" }),
          El({ element: "p", className: "flex-1", innerText: "Status" }),
          El({ element: "p", className: "flex-1", innerText: "Deadline" }),
          El({ element: "p", className: "flex-1", innerText: "Actions" }),
        ],
      }),
      El({
        element: "div",
        id: "tasksContainer",
        children: [
          El({
            element: "div",
            className: "task-row",
            children: [
              El({ element: "p", id: "title-value" }),
              El({ element: "div", id: "Priority-value" }),
              El({ element: "div", id: "Status-value" }),
              El({ element: "div", id: "Deadline-value" }),
              El({
                element: "div",
                id: "iconBar",
                className: "flex h-7 w-30 pr-4 gap-1.5 hidden",
                children: [
                  El({
                    element: "img",
                    src: "../../src/assests/images/delete.svg",
                  }),
                  El({
                    element: "img",
                    src: "../../src/assests/images/pencil.svg",
                  }),
                  El({
                    element: "img",
                    src: "../../src/assests/images/eye.svg",
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
    ],
  });
}

export function addTaskRow({ title, priority, status, deadline }) {
  const taskContainer = document.getElementById("tasksContainer");
  if (!taskContainer) return;

  const newRow = document.createElement("div");
  newRow.className =
    "flex w-full items-center justify-between border-b border-gray-300 h-16 px-10 gap-12";

  const taskDiv = document.createElement("div");
  taskDiv.textContent = title;

  const priorityDiv = document.createElement("div");
  priorityDiv.textContent = priority;
  priorityDiv.className = "rounded-full px-2 py-0.5 text-center";
  if (priority === "Low") priorityDiv.classList.add("bg-gray-200");
  else if (priority === "Medium") priorityDiv.classList.add("bg-yellow-300");
  else if (priority === "High")
    priorityDiv.classList.add("bg-red-500", "text-white");

  const statusDiv = document.createElement("div");
  statusDiv.textContent = status;
  statusDiv.className = "rounded-full px-2 py-0.5 text-center";
  if (status === "Todo") statusDiv.classList.add("bg-red-500", "text-white");
  else if (status === "Doing") statusDiv.classList.add("bg-yellow-300");
  else if (status === "Done")
    statusDiv.classList.add("bg-green-500", "text-white");

  const deadlineDiv = document.createElement("div");
  deadlineDiv.textContent = deadline;

  const originalIconBar = document.getElementById("iconBar");
  const iconBarClone = originalIconBar.cloneNode(true);
  iconBarClone.classList.remove("hidden");
  iconBarClone.style.display = "flex";

  const deleteBtn = iconBarClone.querySelector('img[src*="delete.svg"]');
  if (deleteBtn) {
    deleteBtn.addEventListener("click", () => {
      newRow.remove();

      let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
      tasks = tasks.filter(
        (t) =>
          !(
            t.title === title &&
            t.priority === priority &&
            t.status === status &&
            t.deadline === deadline
          )
      );
      localStorage.setItem("tasks", JSON.stringify(tasks));
    });
  }

  newRow.append(taskDiv, priorityDiv, statusDiv, deadlineDiv, iconBarClone);
  taskContainer.appendChild(newRow);
}

export function saveTaskToLocalStorage(task) {
  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.push(task);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

export function renderTasksFromLocalStorage() {
  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.forEach((task) => addTaskRow(task));
}
