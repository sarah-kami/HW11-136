import { El } from "../../utils/el";

export function ListBody() {
  return El({
    element: "div",
    className: "w-screen h-96",
    children: [
      El({
        element: "div",
        className: "h-16 flex justify-between pr-25 pl-1 pt-5",
        children: [
          El({
            element: "p",
            innerText: "Task Name",
          }),
          El({
            element: "p",
            innerText: "Priority",
          }),
          El({
            element: "p",
            innerText: "Status",
          }),
          El({
            element: "p",
            innerText: "Deadline",
          }),
          El({
            element: "p",
            innerText: "Actions",
          }),
        ],
      }),
      El({
        element:"div",
        className:"h-16 flex justify-between pr-25 pl-1 pt-5",
        children:[
            El({
                element:"p",
                id:"title",
            }),
            El({
                element:"div",
                id:"Priority",
            }),
            El({
                element:"div",
                id:"Status",
            }),
            El({
                element:"div",
                id:"Deadline",
            }),
            El({
                element:"div",
                id:"iconBar",
                className:"flex h-7 w-30 gap-1.5",
                children:[
                    El({
                        element:"img",
                        src:"../../src/assests/images/delete.svg",
                    }),
                    El({
                        element:"img",
                        src:"../../src/assests/images/pencil.svg",
                    }),
                    El({
                        element:"img",
                        src:"../../src/assests/images/eye.svg",
                    }),
                ]
            })
        ]
      })
    ],
  });
}
