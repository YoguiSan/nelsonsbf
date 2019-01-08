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
                <Route path="/experiences" component={ Experiences } />
                <Route path="/skills" component={ Skills } />
                <Route path="/contact" component={ Contact } />
                <Route path="/about" component={ About } />
                <Route path="/" component={ Main } />
                <Route component={ About } />
            </Switch>
        </Router>
    )
}