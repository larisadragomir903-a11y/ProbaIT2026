import "./sign-in.css"
import emailImage from "../../assets/mail.png"

export default function SignIn() {
    return (
        <div className="signincontainer">
            <div className="title-wraper">  
                <p>Forgot Password?</p>
            </div>
            <div className="inputs-wrapper">
                <Input text="Email" image={emailImage}/>
            </div>
        </div>  
    )
}