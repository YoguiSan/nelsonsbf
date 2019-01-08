import React from "react"
import MainImage from '../img/me.jpg';

export default () => {
    return(
        <article id="main">
            <figure>
                <img src={ MainImage } />
                <figcaption>Este site é feito em React</figcaption>
            </figure>
            <section id="social-feeds">
                <h2>Redes sociais</h2>
                <div id="pixlee_container"></div>
            </section>
        </article>
    )
}