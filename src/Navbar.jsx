import React from "react";
class Navbar extends React.Component{
    render(){
        return<>
        
<div class="container">

    <div class="roomcard">
        <img src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85" class="roomImage"  alt="lalitha" />
        <h2 class="roomHeading">Single Room</h2>
        <p class="price">Starting Price:
            <span>₹1000</span>
        </p>
        <button class="button">View Rooms</button>
    </div>

    {/* <div class="roomcard">
        <img src="https://images.unsplash.com/photo-1560448204-e02f11c3d0e2" class="roomImage"  alt="lalitha" />
        <h2 class="roomHeading">Double Room</h2>
        <p class="price">Starting Price:
            <span>₹2000</span>
        </p>
        <button class="button">View Rooms</button>
    </div>
 
    <div class="roomcard">
        <img src="https://images.unsplash.com/photo-1566073771259-6a8506099945" class="roomImage"  alt="lalitha" />
        <h2 class="roomHeading">Deluxe Room</h2>
        <p class="price">Starting Price:
            <span>₹4500</span>
        </p>
        <button class="button">View Rooms</button>
    </div>

    <div class="roomcard">
        <img src="https://images.unsplash.com/photo-1611892440504-42a792e24d32" class="roomImage"  alt="lalitha" />
        <h2 class="roomHeading">Suite Room</h2>
        <p class="price">Starting Price:
            <span>₹6000</span>
        </p>
        <button class="button">View Rooms</button>
    </div> */}

</div>
        </>
    }
}
export default Navbar;