import React from "react"
export default class NavBar extends React.Component{
    render(){
        return(
            <>
            <div id="header">
                      <hr />
                  <div id="head_container">
                    <img src="https://online.kfc.co.in/static/media/Search_Pin.e88a4d93.svg" alt="locatoion" />
                    <p id="head_paragraph">Allow location access for local store menu and promos</p>
                    <button id="set_loc_button">Set Location</button>
                  </div>
                    <hr />
                    </div>
                    {/* navbar 1 section */}
                    <div id="navbar">
                         <div id="kfc_logo_container">
                            <img src="https://online.kfc.co.in/static/media/kfcLogo.492728c6.svg" alt="Kfcimg" id="kfc_logo_img" />
                            <span className="menu_deal">Mean</span>
                            <span className="menu_deal">Deal</span>
                         </div>
                         <div id="sign_container">
                            <img src="https://images.ctfassets.net/wtodlh47qxpt/6bJdGLRkksNvWP4LI9ZiFF/cb89d6393492fd093e0f99980abfa39e/Account_Icon.svg?h=36&w=36&fm=webp&fit=fill" alt="account_img" id="Sign_img" />
                            <button id="sign_in_button">Sign In</button>
                            <hr id="hr"/>
                            <img src="https://images.ctfassets.net/wtodlh47qxpt/6qtBVFuno7pdwOQ9RIvYm9/d13e9b7242980972cf49beddde2cc295/bucket_cart_icon.svg" alt="img"  id="bucket_image"/>
                         </div>
                    </div>

                    

            </>
        )
    }
}