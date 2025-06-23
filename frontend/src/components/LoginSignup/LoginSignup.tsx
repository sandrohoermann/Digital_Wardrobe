import './LoginSignup.css';
import {useState} from 'react';
import email_icon from "../assets/email.png";
import padlock_icon from "../assets/padlock.png";
import user_icon from "../assets/user.png";


const LoginSignup = () =>{
    const[action,setAction] = useState("Login");
/*

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");


    const handleSubmit = async () => {
        if( !email || !password || (action==="Sign Up" && !name )){
            alert("Please fill in all fields");
            return;
        }

        const payload = { email, password, ...(action === "Sign Up" && {name}) };

        try{
            const response = await fetch(`http://localhost:3000/api/auth/${action === "Sign Up" ? "register" : "login"}`), {
                method: "POST",
                headers: { "Content-Type": "application/json",},

            }
        }
    }
*/



    return (
        <div className="container">
            <div className="header">
                <div className="text">{action}</div>
                <div className="underline"></div>
            </div>
            <div className="inputs">
                {action === "Login" ? <div></div> :
                    <div className="input">
                        <img src={user_icon} alt="user icon"/>
                        <input type="text" placeholder="Name" id="name"/>
                    </div>}

                <div className="input">
                    <img src={email_icon} alt="email icon"/>
                    <input type="email" placeholder="Email" id="email"/>
                </div>
                <div className="input">
                    <img src={padlock_icon} alt="password icon"/>
                    <input type="password" placeholder="Password" id="password"/>
                </div>
            </div>
            {action==="Sign Up"?<div></div>:<div className="forgot-password">Lost Password? <span>click here!</span></div>}
            <div className="submit-container">
                <div className={action==="Login"?"submit gray":"submit"} onClick={()=>{setAction("Sign Up")}}>Sign up</div>
                <div className={action==="Sign Up"?"submit gray":"submit"} onClick={()=>{setAction("Login")}}>Login</div>
            </div>
        </div>
    )
}

export default LoginSignup;