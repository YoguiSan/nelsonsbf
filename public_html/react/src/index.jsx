import React from "React";
import ReactDOM from "react-dom";
import MenuTop from "./ui/menuTop.js";
import Content from "./ui/content.js"
//import style from "./sass/index.scss";
import style from "./sass/menus.scss";

ReactDOM.render(
    <div>
        <MenuTop />
        <Content page={ location.hash } />
    </div>
    ,document.getElementById("root")
)