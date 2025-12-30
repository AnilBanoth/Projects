import { Component } from "react";
import OfferMap from "../OfferMap";
import { offerData } from "../AfferData";

export default class About extends Component {
  render() {
    return (
      <>
        <h1 id="savemore_heading">Save More as you order</h1>
        <div id="offer_container">
        {
            offerData.map((data=>{
                return(
                <OfferMap img={data.bannerImage} text={data.badgeText} title={data.title} minvalue={data.minOrderValue} ctatext={data.ctaText} detals={data.detailsLink}/>
            
            )}))
        }
        </div>
      </>
    );
  }
 
}
            
       
        {/* <h1 id="about">SAVE MORE AS YOU ORDER</h1>
        <div id="offers">
            <div className="orders">
                <img src="https://orderserv-kfc-assets.yum.com/15895bb59f7b4bb588ee933f8cd5344a/images/offers/xl/CHKZINGER.jpg?ver=75.87" alt="" className="offerCard"/>
                <h2 className="offerHeading">Free classics Zinger</h2>
                <h2 className="view">min. order value 499</h2>
                <button className="viewButton">View Deatils</button>
                <br />
                <button className="applyButton">Applay Offer</button>
            </div>
            <div className="orders">
                <img src="https://orderserv-kfc-assets.yum.com/15895bb59f7b4bb588ee933f8cd5344a/images/offers/xl/ADDCHK99.jpg?ver=75.87" alt="" className="offerCard"/>
                <h2 className="offerHeading">Chicken @ RS 99</h2>
                <h2 className="view">min. order value 499</h2>
                <button className="viewButton">View Deatils</button>
                <br />
                <button className="applyButton">Applay Offer</button>
            </div>
             <div className="orders">
                <img src="https://orderserv-kfc-assets.yum.com/15895bb59f7b4bb588ee933f8cd5344a/images/offers/xl/BIGSAVE.jpg?ver=75.87" alt="" className="offerCard"/>
                <h2 className="offerHeading">UPTO RS 100 OFF</h2>
                <h2 className="view">min. order value 699</h2>
                <button className="viewButton">View Deatils</button>
                <br />
                <button className="applyButton">Applay Offer</button>
            </div>
            <div className="orders">
                <img src="https://orderserv-kfc-assets.yum.com/15895bb59f7b4bb588ee933f8cd5344a/images/offers/xl/VEGZINGER.jpg?ver=75.87" alt="" className="offerCard"/>
                <h2 className="offerHeading">FREE VEG ZINGER</h2>
                <h2 className="view">min. order value 499</h2>
                <button className="viewButton">View Deatils</button>
                <br />
                <button className="applyButton">Applay Offer</button>
            </div>
            <div className="orders">
                <img src="https://orderserv-kfc-assets.yum.com/15895bb59f7b4bb588ee933f8cd5344a/images/offers/xl/FREEROLL.jpg?ver=75.87" alt="" className="offerCard"/>
                <h2 className="offerHeading">FREE DOUBLE CHICKEN ROLL</h2>
                <h2 className="view">min. order value 499</h2>
                <button className="viewButton">View Deatils</button>
                <br />
                <button className="applyButton">Applay Offer</button>
            </div>
            <div className="orders">
                <img src="https://orderserv-kfc-assets.yum.com/15895bb59f7b4bb588ee933f8cd5344a/images/offers/xl/FREESTRIPS.jpg?ver=75.87" alt="" className="offerCard"/>
                <h2 className="offerHeading">FREE STRIPS (3PC)</h2>
                <h2 className="view">min. order value 399</h2>
                <button className="viewButton">View Deatils</button>
                <br />
                <button className="applyButton">Applay Offer</button>
            </div>
            <div className="orders">
                <img src="https://orderserv-kfc-assets.yum.com/15895bb59f7b4bb588ee933f8cd5344a/images/offers/xl/FREERPC.jpg?ver=75.87" alt="" className="offerCard"/>
                <h2 className="offerHeading">FREE POPCON (REG)</h2>
                <h2 className="view">min. order value 399</h2>
                <button className="viewButton">View Deatils</button>
                <br />
                <button className="applyButton">Applay Offer</button>
            </div>

            
        </div> */}
        
