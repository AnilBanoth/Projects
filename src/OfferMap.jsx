import { Component } from "react";
export default class OfferMap extends Component{

    constructor(props){
        super(props);
        console.log(this.props);
    }
    render(){
        return(<>
        <div id="burger_container">
            <div id="image_conatiner">
            <img src={this.props.img} alt={this.props.title} id="offer_image" />
           </div>
           <h4>{this.props.text}</h4>
           <h4>{this.props.title}</h4>
           <h4>{this.props.minvalue}</h4>
           <h4>{this.props.ctatext}</h4>
           <h4>{this.props.details}</h4>
        </div>
        </>)
    }
    
}