import React, { Component } from 'React';

class Content extends React.Component{
    constructor(props){
        super(props);
        this.state = { page: (this.props.page ? this.props.page.replace("#", "") : "index") };
    }
    render(){
        return(
            <main>
                { this.state.page }
            </main>
        )
    }
}

export default Content