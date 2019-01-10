import React from "React";
import ReactDOM from "react-dom";
import MenuTop from "./ui/menuTop.js";
import Content from "./ui/content.js"
import "./sass/index.scss";
import "./sass/menus.scss";

ReactDOM.render(
    <div>
        <MenuTop />
        <Content page={ location.hash } />
    </div>
    ,document.getElementById("root")
)