import { El } from "../../utils/el";
import {
  addTaskRow,
  saveTaskToLocalStorage,
  renderTasksFromLocalStorage,
} from "../listBody/listBody.js";

export function Header() {
  return El({
    element: "div",
    className: "header w-screen h-16 bg-violet-600 flex justify-between",
    children: [
      El({
        element: "div",
        className: "flex items-center p-2 gap-3",
        children: [
          El({
            element: "img",
            src: "../../src/assests/images/menu.svg",
            className: "w-10 h-9",
          }),
          El({
            element: "p",
            innerText: "My To-Do Tasks",
            className: "text-amber-50 text-3xl",
          }),
        ],
      }),
      El({
        element: "div",
        className: "flex items-center p-2 gap-3",
        children: [
          El({
            element: "input",
            placeholder: "search",
            className: "w-50 h-8 rounded-md p-1.5 bg-purple-600",
          }),
          El({
            element: "img",
            src: "../../src/assests/images/filter.svg",
            className: "w-10 h-9",
          }),
          El({
            element: "button",
            id: "addbtn",
            className: "flex w-8 h-8",
            children: [
              El({ element: "img", src: "../../src/assests/images/add.svg" }),
            ],
          }),
        ],
      }),
    ],
  });
}

export function buttonClick() {
  const addButton = document.getElementById("addbtn");
  if (!addButton) return;

  addButton.addEventListener("click", () => {
    const modal = document.createElement("div");
    modal.id = "modal";
    modal.className = `
      fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2
      bg-white shadow-2xl rounded-xl p-10 
      w-2/4 flex flex-col gap-6 z-[9999]
    `;

    modal.innerHTML = `
      <h2 class="text-2xl font-bold mb-4">Add New Task</h2>

      <label class="flex flex-col gap-1">
        <span>Task Name</span>
        <input id="taskname" type="text" class="border rounded p-2"/>
      </label>

      <label class="flex flex-col gap-1">
        <span>Priority</span>
        <select id="priority" class="border rounded p-2">
          <option value="">Select Priority</option>
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>
      </label>

      <label class="flex flex-col gap-1">
        <span>Status</span>
        <select id="status" class="border rounded p-2">
          <option value="">Select Status</option>
          <option value="Todo">Todo</option>
          <option value="Doing">Doing</option>
          <option value="Done">Done</option>
        </select>
      </label>

      <label class="flex flex-col gap-1">
        <span>Deadline</span>
        <input id="deadline" type="date" class="border rounded p-2"/>
      </label>

      <div class="flex justify-between pt-5">
        <button id="submitTask" class="px-6 py-2 bg-black text-white rounded-lg cursor-pointer">Submit</button>
        <button id="closeModal" class="px-6 py-2 border border-black rounded-lg cursor-pointer">Close</button>
      </div>
    `;

    document.body.appendChild(modal);

    const submitBtn = modal.querySelector("#submitTask");
    const closeBtn = modal.querySelector("#closeModal");

    closeBtn.addEventListener("click", () => modal.remove());

    submitBtn.addEventListener("click", () => {
      const title = modal.querySelector("#taskname").value;
      const priority = modal.querySelector("#priority").value;
      const status = modal.querySelector("#status").value;
      const deadline = modal.querySelector("#deadline").value;

      if (!title || !priority || !status || !deadline) {
        alert("please complete all fields");
        return;
      }

      addTaskRow({ title, priority, status, deadline });
      saveTaskToLocalStorage({ title, priority, status, deadline });

      modal.remove();
    });
  });
}

window.addEventListener("DOMContentLoaded", () => {
  renderTasksFromLocalStorage();
});
