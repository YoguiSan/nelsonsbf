import React from "react"

import RaizerLogo from "../../img/logo-raizer.png"
import TDPLogo from "../../img/tdp-logo.jpeg"

import FacebookLogo from "../../img/Facebook-icon.png"

export default class Music extends React.Component{
    constructor(){
        super()
        this.state = {
            showDeezerPlayer: false,
            showSpotifyPlayer: false
        }
    }

    togglePlayer(player){
        switch(player){
            case "Deezer":
                this.setState({
                    showDeezerPlayer: !this.state.showDeezerPlayer
                })
                break
            case "Spotify":
                this.setState({
                    showSpotifyPlayer: !this.state.showSpotifyPlayer
                })
                break
        }
    }

    render(){
        const deezerPlayer = <iframe id="deezer-player" scrolling="no" frameborder="0" allowTransparency="true" src="https://www.deezer.com/plugins/player?format=classic&autoplay=false&playlist=true&width=700&height=350&color=007FEB&layout=dark&size=medium&type=playlist&id=4361642226&app_id=1" width="700" height="350"></iframe>
        const spotifyPlayer = <iframe id="spotify-player" src="https://open.spotify.com/embed/artist/5CmvzLcsVUHxt4dxYrBZ3W" width="300" height="380" frameborder="0" allowtransparency="true" allow="encrypted-media"></iframe>
        return(
            <article id="music">
                <h1>Projetos musicais</h1>
                <section>
                    <h2>Raizer Project</h2>
                    <figure>
                        <img src={ RaizerLogo } />
                    </figure>
                    <p>Projeto de música eletrônica experimental, ativo desde 2015 e com dois álbuns e um EP lançados</p>
                    <div className="player-toggle-container">
                        <button className="player-toggle" onClick={() => this.togglePlayer("Deezer") }>{ this.state.showDeezerPlayer ? "Fechar" : "Ouvir no Deezer" }</button>
                        { this.state.showDeezerPlayer ? deezerPlayer : null }
                        <button className="player-toggle" onClick={() => this.togglePlayer("Spotify") }>{ this.state.showSpotifyPlayer ? "Fechar" : "Ouvir no Spotify" }</button>
                        { this.state.showSpotifyPlayer ? spotifyPlayer : null }
                    </div>
                    <div className="social-container">
                        <a href="https://www.facebook.com/raizerproject/"><img src={ FacebookLogo } /></a>
                    </div>
                </section>

                <section>
                    <h2>Transtorno de Pensamento</h2>
                    <figure>
                        <img src={ TDPLogo } />
                    </figure>
                    <div className="social-container">
                        <p>Indisponível no momento</p>
                    </div>
                    <p>Mais informações em breve</p>
                </section>
            </article>
        )
    }
}