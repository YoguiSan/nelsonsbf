import React from "react"
import MainImage from '../img/me.jpg';
import ReactLogo from "../img/apowermirror.png"

export default () => {
    return(
        <article id="main">
            <figure>
                <img src={ MainImage } className="foreground" />
                <img src={ ReactLogo } className="background" />
                <figcaption>Este site é feito em React</figcaption>
            </figure>
            <section id="social-feeds">
                <h2>Redes sociais</h2>
                <div id="pixlee_container"></div>
            </section>
        </article>
    )
}