import React,{ Component } from "react"

export default class Menu extends Component{
render()
{
    return(
        <>
        <div id="start_btn_container">
            <p>LET'S ORDER FOR DELIVERY, PICK UP, OR DINE-IN</p>
            <button id="start_btn">Start order</button>
        </div>
            <h3 id="browse_menu">BROWSE MENU CATEGORIES</h3>
            <h1 id="line"></h1>
            <div id="first_div">
                <div id="epic_bucket">
                    <img className="" id="epic_image" src="https://images.ctfassets.net/wtodlh47qxpt/wAKmOMcpTm0yfspLrl20B/a49799960b22ba96b733f54971d96825/KFC-category-EPIC-Bucket-1_All-in-one-bucket-delivery_-28th-JAN_1.jpg?fm=webp&fit=fill" alt="image" />
                    <div id="epic_name"><h1>EPIC BUCKET OF THE DAY</h1></div>
                </div>
                <div id="four_items">
                    <div id="goldedition">
                    <img className="item"src="https://images.ctfassets.net/wtodlh47qxpt/4AcPJzGNNxfXiF1rWvlydj/2a8548a717ff678fbfb0d881b7367ba8/KFC-Gold-Burger-White-Category-23MAY_4.jpg?fm=webp&fit=fill" alt="burgerimage" />
                    <div className="item_names"><h2>GOLD EDITION</h2></div>
                </div>
                 <div id="box_meals">
                    <img className="item" src="https://images.ctfassets.net/wtodlh47qxpt/7zQ4a4xD9BW9Qyl03WlTqR/bbcea04b544b8700ea7fe7834d85feb7/KFC-Box-Meals.jpg?fm=webp&fit=fill" alt="Boxmealsimage" />
                     <div className="item_names"><h2>BOX MEALS</h2></div>
                </div>
                 <div id="variety_bucket">
                    <img className="item" src="https://images.ctfassets.net/wtodlh47qxpt/5iYMlSgO8gr09Rjbn185qs/8f330ee5eb94ba4eff4f4552e361218d/KFC-Variety-Bucket.jpg?fm=webp&fit=fill" alt="varietybucketimage" />
                    <div className="item_names"><h2>VARIENTY BUCKETS</h2></div>
                </div>
                <div id="veg">
                    <img  className="item"src="https://images.ctfassets.net/wtodlh47qxpt/169o6qKazOgakFLMKkHUGY/d9d657af816a140bdaf3f5a7d64e3ef7/KFC-Veg.jpg?fm=webp&fit=fill" alt="vegimage" />
                    <div className="item_names"><h2>VEG</h2></div>
                </div>
                </div>
            </div>
            <div id="second_div">
                <div id="chicken_bucket">
                   <img className="item2" src="https://images.ctfassets.net/wtodlh47qxpt/2A4wJjZ8ZvCyj7RSxI3iTk/f403b8ceb2f120bf7ef36d5a913ddf6f/KFC-White-Chicken-Bucket.jpg?fm=webp&fit=fill" alt="ChickenBucketimage" />
                   <div className="item_names2"><h2>ChickenBucket</h2></div>
                </div>
                <div id="burger">
                    <img className="item2" src="https://images.ctfassets.net/wtodlh47qxpt/3NdeHBtjjYPHMAoOTpEZ0w/d6c6fadd15bcfa8f6bc969aa02207f0c/KFC-Burger.jpg?fm=webp&fit=fill" alt="Burgerimage" />
                    <div className="item_names2"><h2>Burger</h2></div>
                </div>
                <div id="snacks">
                    <img className="item2" src="https://images.ctfassets.net/wtodlh47qxpt/5VQAImh8fghx8cYtmjRBxu/050c6b65545546ecca314321a5dddc15/CAT89?fm=webp&fit=fill" alt="Snacksimage" />
                    <div className="item_names2"><h2>Snacks</h2></div>
                </div>
                <div id="rice_bowl">
                    <img className="item2" src="https://images.ctfassets.net/wtodlh47qxpt/7tEmaFwdTOKmVNf724nD21/cb386eac4c508bce817d3daa22a1d3b6/KFC-rice-bowl.jpg?fm=webp&fit=fill" alt="RiceBowlimage" />
                    <div className="item_names2"><h2>RiceBowl</h2></div>
                </div>
            </div>
            <div id="third_div">
                <div id="bevarages">
                    <img className="item3" src="https://images.ctfassets.net/wtodlh47qxpt/1cS5c1DDcmYuwT0g2edC3f/48712d8b753b8cb6c6abd662398fec70/KFC-Beverages.jpg?fm=webp&fit=fill" alt="RiceBowlimage" id="bevarageImg"/>
                    <div className="item_names3"><h2>Bevarages & Deserts</h2></div>
                </div>
                <div id="its_finger_image">
                    <img  id="finger_image" src="https://online.kfc.co.in/static/media/Finger_lickInDesk.a7d05386.svg" alt="" />
                </div> 
            </div>
        </>
    )
}
}