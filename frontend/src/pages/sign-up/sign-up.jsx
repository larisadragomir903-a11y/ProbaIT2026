import  "./sign-up.css"
import Input from "./input/input.jsx"
import nameImage from "../../assets/nameicon.png.png"
import emailImage from "../../assets/mail.png"
import lock1Image from "../../assets/lock1.png"
import lockImage from "../../assets/lock.png"
import phoneImage from "../../assets/phone.png"
import { useState } from "react"

export default function SignUp(){

    const [remembername, setRememberFullName]=useState("");
    const [rememberemail, setRememberEmail]=useState("");
    const [rememberphone, setRememberPhoneNumber]=useState("");
    const [rememberpassword, setRememberPassword]=useState("");
    const [rememberconfirmpassword, setRememberConfirmPassword]=useState("");

    const server= 'http://localhost:2375'

    async function handlesignup(name, email, phone, password, confirmpassword){
        const requestBody={
            name: name,
            email: email,
            phone: phone,
            password: password,
            confirmpassword: confirmpassword
        }
        const val=await fetch(server+'/user-post', {
                method: 'POST',
                headers: {"content-type": "application/json"},
                body: JSON.stringify(requestBody)
        })
    }

    return(
     <div className="signupcontainer">
                <div className="title-wraper">
                    <p>Pregatit sa devii influencer?</p>
                </div>
                <div className="inputs-wrapper">
                    <Input text="Full Name" image={nameImage} setThing={setRememberFullName}/>
                    <Input text="Email" image={emailImage} setThing={setRememberEmail}/>
                    <Input text="Phone Number" image={phoneImage} setThing={setRememberPhoneNumber}/>
                    <Input text="Password" image={lock1Image} setThing={setRememberPassword}/>
                    <Input text="Confirm Password" image={lockImage} setThing={setRememberConfirmPassword}/>
                </div>
                <div className="signupbutton-wrapper">
                    <button 
                    onClick={()=>{
                        handlesignup(remembername, rememberemail, rememberphone, rememberpassword, rememberconfirmpassword)
                        console.log(remembername, rememberemail, rememberphone, rememberpassword, rememberconfirmpassword)
                    }}
                    >
                        Sign Up
                    </button>
                </div>
        </div>
    )
}
