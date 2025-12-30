import React from "react";
class App extends React.Component{
    render(){
        return <>
{/*         
        <div id="navBar">
            <ul id="navbarList">
            <img src="https://lalitha-hotel-xuhu.onrender.com/static/images/logo.png" alt="lalitha" id="image"/>
            <h1 id="logoHeading">Lalitha Grand Hotel</h1>
                <li class="navItems">Home</li>
                <li class="navItems">About</li>
                <li class="navItems">Rooms</li>
                <li class="navItems">Booking</li>
                <li class="navItems">Login</li>
            </ul>
        </div> */}

        <div id="navBar">
            <ul className="list">
                <img src="https://online.kfc.co.in/static/media/kfcLogo.492728c6.svg" alt="kfc" className="image"/>
                <li>Menu</li>
                <li>Deals</li>
                <li>Sign in</li>
                <li><img src="https://online.kfc.co.in/" alt="1" className="bukiteimg"/></li>
                
            </ul>
        </div>
        <div className="container">
            <h1>LET'S ORDER FOR DELIVERY, PICK UP, OR DINE-IN</h1>
            <button className="orderButton">start order</button>
        </div>
        </>
    }
}
export default App;



