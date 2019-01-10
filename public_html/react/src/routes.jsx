import React from "react"
import { BrowserRouter as Router, Route, Switch } from "react-router-dom"
import Main from "./pages/main"
import Experiences from "./pages/experiences"
import Skills from "./pages/skills"
import Contact from "./pages/contact"
import About from "./pages/about"
import Music from "./pages/projects/music"
import Web from "./pages/projects/web"
import Other from "./pages/projects/other"

export default () => {
    return(
        <Router>
            <Switch>
                <Route path="/react/public/experiences" component={ Experiences } />
                <Route path="/react/public/skills" component={ Skills } />
                <Route path="/react/public/contact" component={ Contact } />
                <Route path="/react/public/about" component={ About } />
                <Route path="/react/public/music" component={ Music } />
                <Route path="/react/public/web" component={ Web } />
                <Route path="/react/public/other" component={ Other } />
                <Route path="/react/public/" component={ Main } />
                <Route component={ About } />
            </Switch>
        </Router>
    )
}