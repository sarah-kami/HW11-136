import {El} from "../../utils/el"

export function Header() {
    return El({
        element:"div",
        className:"header w-screen h-16 bg-violet-600 flex justify-between ",
        children:[
            El({
                element:"div",
                className:"flex items-center p-2 gap-3",
                children: [
            El({
                element: "img",
            src: "../../src/assests/images/menu.svg",
            className: "w-10 h-9",
            }),
            El({
                element:"p",
                innerText:"My To-Do Tasks",
                className:"text-amber-50 text-3xl"
            })
            
        ]
            }),
            El({
                element:"div",
                className:"flex items-center p-2 gap-3",
                children:[
                    El({
                        element:"input",
                        placeholder:"search",
                        className:"w-50 h-8 rounded-md p-1.5 bg-purple-600"
                    }),
                    El({
                        element:"img",
                        src:"../../src/assests/images/filter.svg",
                        className: "w-10 h-9",
                    }),
                    El({
                        element:"button",
                        className:"w-8 h-8",
                        children:[
                            El({
                                element:"img",
                                src:"../../src/assests/images/add.svg"
                            })
                        ]
                    })
                ]
            })
        ]
        
        
    })
}