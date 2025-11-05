import { El } from "../../utils/el";

export function Header() {
  return El({
    element: "div",
    className: "header w-screen h-16 bg-violet-600 flex justify-between ",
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
            className: " flex w-8 h-8",
            children: [
              El({
                element: "img",
                src: "../../src/assests/images/add.svg",
              }),
            ],
          }),
        ],
      }),
    ],
  });
}

export function buttonClick() {
  const addButton = document.getElementById("addbtn");

  addButton.addEventListener("click", function () {
    const modal = document.createElement("div");
    modal.id = "modal";

    modal.style.position = "fixed";
    modal.style.top = "50%";
    modal.style.left = "50%";
    modal.style.transform = "translate(-50%, -50%)";
    modal.style.background = "#fff";
    modal.style.padding = "30px";
    modal.style.borderRadius = "12px";
    modal.style.width = "80%";
    modal.style.height = "60%";
    modal.style.boxShadow = "0 0 25px rgba(0, 0, 0, 0.3)";
    modal.style.zIndex = "9999"; //modal roye eleman haye dige gharar migire
    modal.style.display = "flex";
    modal.style.flexDirection = "column";
    modal.style.gap = "20px";

    modal.innerHTML = `
      <h2 class="font-bold text-3xl">Add Task</h2>

      <label>Task Name</label>
      <input id="taskname" type="text" placeholder="Enter task name" />

      <label>Priority</label>
      <input id="priority" type="text" placeholder="Enter priority" />

      <label>Status</label>
      <input id="status" type="text" placeholder="Enter status" />

      <label>Deadline</label>
      <input id="deadline" type="date" />

      <button id="closeModal"
        style="margin-top: auto; align-self: flex-start;">
        Close
      </button>
    `;

    document.body.appendChild(modal);

    document.getElementById("closeModal").addEventListener("click", () => {
      modal.remove();
    });
  });
}
