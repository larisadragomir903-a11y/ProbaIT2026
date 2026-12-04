import homepage from "./homepage.css";
import Navbar from "../navbar/navbar.jsx"
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Homepage() {
    const navigate = useNavigate();

    return (
        <><Navbar />
        <div className="homepage-container">
            <p>Bine ai venit pe platforma de vloguri a departamentului de IT!</p>
        </div></>
    );
}