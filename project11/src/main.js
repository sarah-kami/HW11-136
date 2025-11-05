import "./style.css";

import { Header } from "./components/header/header";
import { ListBody } from "./components/listBody/listBody";

const app = document.getElementById("app");
app.append(Header(), ListBody());
