import React from "react";
import ReactDOM from "react-dom/client";
import "./KfcFile.css"
import NavBar from "./KfcProject/Navbar";
import Menu from "./KfcProject/Menu";
import About from "./KfcProject/About";
import Footer from "./KfcProject/Footer";
// import "./Index.css"
// import App from "./App";
// import KFCFile from "./KFCFile";
/*
import Header from "./Header";
import Fotter from "./Fotter";
import Navbar from "./Navbar";
import Banner from "./Banner";
import Signin from "./Signin";
*/
let root=ReactDOM.createRoot(document.getElementById("root"));
root.render(<>
           {/* <Header></Header>
           <Fotter></Fotter>
           <Navbar></Navbar>
           <Navbar></Navbar>
           <Navbar></Navbar>
           <Navbar></Navbar>
           <Banner></Banner>
           <Signin></Signin> */}
           <NavBar></NavBar>
           <Menu></Menu>
           <About></About>
           <Footer></Footer>
</>)
