import './LoginSignup.css';
import {useState} from 'react';
import email_icon from "../assets/email.png";
import padlock_icon from "../assets/padlock.png";
import user_icon from "../assets/user.png";


const LoginSignup = () => {
    const [action, setAction] = useState("Login");
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");


    const handleSubmit = async () => {
        if (!email || !password || (action === "Sign Up" && !name)) {
            alert("Please fill in all fields");
            return;
        }

        const payload = {email, password, ...(action === "Sign Up" && {name})};

        try {
            const response = await fetch(`http://localhost:3000/api1/auth/${action === "Sign Up" ? "register" : "login"}`, {
                method: "POST",
                headers: {"Content-Type": "application/json",},
                body: JSON.stringify({payload}),
            })
            if(!response.ok){
                const errortext = await response.text();
                alert("Error: " + errortext);
                return;
            }

            const data = await response.json();
            alert(`${action} successful`);
            console.log("Server response: ", data);

        }catch(error){
            console.error("Error at Request: ", error);
            alert("An error occured");
        }
    };





    return (
        <div className="container">
            <div className="header">
                <div className="text">{action}</div>
                <div className="underline"></div>
            </div>
            <div className="inputs">
                {action === "Login" ? <div></div> : (
                    <div className="input">
                        <img src={user_icon} alt="user icon"/>
                        <input type="text" placeholder="Name" id="name" value={name} onChange={e => setName(e.target.value)}/>
                    </div>
                )}
                <div className="input">
                    <img src={email_icon} alt="email icon"/>
                    <input type="email" placeholder="Email" id="email" value={email} onChange={e => setEmail(e.target.value)}/>
                </div>
                <div className="input">
                    <img src={padlock_icon} alt="password icon"/>
                    <input type="password" placeholder="Password" id="password" value={password} onChange={e => setPassword(e.target.value)}/>
                </div>
            </div>
            {action==="Sign Up"?<div></div>:<div className="forgot-password">Lost Password? <span>click here!</span></div>}
            <div className="submit-container">
                <div className={action==="Login"?"submit gray":"submit"} onClick={()=>{setAction("Sign Up")}}>Sign up</div>
                <div className={action==="Sign Up"?"submit gray":"submit"} onClick={()=>{setAction("Login")}}>Login</div>
                <div className="submit" onClick={handleSubmit}>{action}</div>
            </div>
        </div>
    );
};

export default LoginSignup;