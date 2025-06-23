import './LoginSignup.css';
import {useState} from 'react';
import email_icon from "../assets/email.png";
import padlock_icon from "../assets/padlock.png";
import user_icon from "../assets/user.png";
import Home from "../../pages/Home.tsx";




const SignUpView = () => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");


    const handleSubmit = async (event: { preventDefault: () => void; }) => {

        event.preventDefault();

        if (!email || !password ||  !name) {
            alert("Please fill in all fields");
            return;
        }

        const payload = {email, password, name};

        try {
            const response = await fetch(`http://localhost:3000/api1/auth/register`, {
                method: "POST",
                credentials: "include",
                headers: {"Content-Type": "application/json",},
                body: JSON.stringify(payload),
            })

            if(!response.ok){
                const data = await response.json();
                const error = data.message
                alert("Error: " + error);
                return;
            }

            const data = await response.json();
            alert(`sign up successful`);
            window.document.location.href = "http://localhost:5173/frontend/src/pages/Home.tsx"
            console.log("Server response: ", data);

        }catch(error){
            console.error("Error at Request: ", error);
        }
    };

    return (
        <form className="container" onSubmit={handleSubmit}>
            <div className="header">
                <div className="text">Sign up</div>
                <div className="underline"></div>
            </div>
            <div className="inputs">
                <div className="input">
                    <img src={user_icon} alt="user_icon"/>
                    <input type="text" required={true} placeholder="Name" id="name" value={name}
                           onChange={e => setName(e.target.value)}/>
                </div>
                <div className="input">
                    <img src={email_icon} alt="email icon"/>
                    <input type="email" required={true} placeholder="Email" id="email" value={email}
                           onChange={e => setEmail(e.target.value)}/>
                </div>
                <div className="input">
                    <img src={padlock_icon} alt="password icon"/>
                    <input type="password" required={true} placeholder="Password" id="password" value={password}
                           onChange={e => setPassword(e.target.value)}/>
                </div>
            </div>
            <div className="submit-container">
                <a href="/">Already have an account? Click here</a>
                <button className="submit" type="submit">Submit</button>
            </div>
        </form>
    );
}
;

export default SignUpView;