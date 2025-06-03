import './LoginSignup.css';
import {useState} from 'react';
import email_icon from "../assets/email.png";
import padlock_icon from "../assets/padlock.png";
import user_icon from "../assets/user.png";

const LoginSignup = () =>{

    const[action,setAction] = useState("Login");

    const loginForm = document.getElementsByClassName("input")

    loginForm[0].addEventListener("submit", (e) => {
        e.preventDefault();
        let email = document.getElementById("email") as HTMLInputElement | null;
        let password = document.getElementById("password") as HTMLInputElement | null;

        if (email && password) {

            if (email.value == "" || password.value == "") {
                alert("Ensure you input a value in both fields!");
            } else {
                // perform operation with form input
                alert("This form has been successfully submitted!");
                console.log(
                    `This form has a username of ${email.value} and password of ${password.value}`
                );
            }
        }
    })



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