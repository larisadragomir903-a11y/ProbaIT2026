import { useState } from 'react'
import './navbar.css'
import logo from "../../assets/vlog.png"
import IT from "../../assets/IT.png"
import login from "../../assets/login.png"
import register from "../../assets/Register.png"
import search from "../../assets/search.png"

export default function Navbar() {
    return (
        <div className="navbarcontainer">
            <div className="Left-container">
                <div className="logo-wrapper">
                    <img src={logo} alt="Logo" className="vlogobutton" />
                </div>
                <div className="IT-wrapper">
                    <img src={IT} alt="Logo" className="ITbutton" />
                </div>
            </div>
            <div className="Right-container">
                <div className="search-wrapper">
                    <img src={search} alt="Logo" className="searchbutton" />
                </div>
                <div className="login-wrapper">
                    <img src={login} alt="Logo" className="loginbutton" />
                </div>
                <div ClassName="register-wrapper">
                    <img src={register} alt="Logo" className="registerbutton" />
                </div>
            </div>
        </div>
    )
}