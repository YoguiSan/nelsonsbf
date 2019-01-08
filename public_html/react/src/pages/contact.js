import React from "react"

export default () => {
    return(
        <article id="contact">
            <h1>Contato</h1>
            <section>
                <h2>E-mails</h2>
                    <p>
                        <a href="mailto:nelsonsbf@protonmail.com">nelsonsbf@protonmail.com</a>
                    </p>
                    <p>
                        <a href="mailto:nelsonsbf@outlook.com">nelsonsbf@outlook.com</a>
                    </p>
            </section>
            <section>
                <h2>Telefones/Whatsapp/Telegram</h2>
                { /*<p className="phone">
                    <span id="logo-claro" className="logo-small"></span>(11)99362-0453
                </p> */}
                <p className="phone">
                    <span id="logo-tim" className="logo-small"></span>(11)97752-7574
                </p>
            </section>
        </article>
    )
}