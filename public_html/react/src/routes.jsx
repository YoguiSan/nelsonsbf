import React from "react"
import { BrowserRouter as Router, Route, Switch } from "react-router-dom"
import Main from "./pages/main"
import Experiences from "./pages/experiences"
import Skills from "./pages/skills"
import Contact from "./pages/contact"
import About from "./pages/about"

export default () => {
    return(
        <Router>
            <Switch>
                <Route path="/react/public/experiences" component={ Experiences } />
                <Route path="/react/public/skills" component={ Skills } />
                <Route path="/react/public/contact" component={ Contact } />
                <Route path="/react/public/about" component={ About } />
                <Route path="/react/public/" component={ Main } />
                <Route component={ About } />
            </Switch>
        </Router>
    )
}