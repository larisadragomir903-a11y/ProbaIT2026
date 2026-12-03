import  "./sign-up.css"
import Input from "./input/input.jsx"
import nameImage from "../../assets/nameicon.png.png"
import emailImage from "../../assets/mail.png"
import lock1Image from "../../assets/lock1.png"
import lockImage from "../../assets/lock.png"
import phoneImage from "../../assets/phone.png"
import Button from "../../assets/signupbutton.png"

export default function SignUp(){
    return <div className="signupcontainer">
            <div className="title-wraper">
                <p>Pregatit sa devii influencer?</p>
            </div>
            <div className="inputs-wrapper">
                <Input text="Full Name" image={nameImage} />
                <Input text="Email" image={emailImage} />
                <Input text="Phone Number" image={phoneImage} />
                <Input text="Password" image={lock1Image} />
                <Input text="Confirm Password" image={lockImage} />
            </div>
            <div className="signupbuttoncontainer">
                <img src={Button} alt="Logo" className="signupbutton" />
                <div className="signup-wrapper">
                    <p>Sign Up</p>
                </div>
            </div>
        </div>
}
