import { useState } from 'react'
import './App.css'
import SignUp from './pages/sign-up/sign-up.jsx'
import Navbar from './pages/navbar/navbar.jsx'
import Testoasa from './assets/testoasa.png'
import Robotei from './assets/robotei.png'
import Group from './assets/Group.png'


function App() {

  return (
  <div className="container">
      <Navbar />
      <SignUp />
      <div className="bg-testoasa">
        <img src={Testoasa} alt="Logo" className="testoasa" />
      </div>
      <div className="bg-robotei">
        <img src={Robotei} alt="Logo" className="robotei" />
      </div>
      <div className="bg-group">
        <img src={Group} alt="Logo" className="group" />
      </div>
  </div>
  )
}export default App