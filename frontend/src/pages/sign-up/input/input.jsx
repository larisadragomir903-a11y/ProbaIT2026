import './input.css'
import nameImage from '../../../assets/nameicon.png.png'
import emailImage from '../../../assets/mail.png'
import lock1Image from '../../../assets/lock1.png'
import lockImage from '../../../assets/lock.png'
import phoneImage from '../../../assets/phone.png'  
 export default function Input(props){
    const {text, image} = props
    return <div className="inputwrapper">
            <img src={image} className="img" />
            <input type="text" placeholder={text} />

    </div>
 }