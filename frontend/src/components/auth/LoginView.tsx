import {useState} from 'react';
import email_icon from "../assets/email.png";
import padlock_icon from "../assets/padlock.png";



const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");


    const handleSubmit = async () => {
        if (!email || !password) {
            alert("Please fill in all fields");
            return;
        }

        const payload = {email, password};

        try {
            // todo: axios einbauen

            const response = await fetch(`http://localhost:3000/api1/auth/login`, {
                method: "POST",
                credentials: "include",
                headers: {"Content-Type": "application/json",},
                body: JSON.stringify(payload),
            })
            if(!response.ok){
                const errortext = await response.text();
                alert("Error: " + errortext);
                return;
            }

            const data = await response.json();


            alert(`Login successful`);
            console.log("Server response: ", data);
            window.document.location.href = "http://localhost:5173/frontend/src/pages/Home.tsx";


        }catch(error){
            console.error("Error at Request: ", error);
            alert("An error occured");
        }
    };


    return (
        <div className="container">
            <div className="header">
                <div className="text">Login</div>
                <div className="underline"></div>
            </div>
            <div className="inputs">


                <div className="input">
                    <img src={email_icon} alt="email icon"/>
                    <input type="email" placeholder="Email" id="email" value={email} onChange={e => setEmail(e.target.value)}/>
                </div>
                <div className="input">
                    <img src={padlock_icon} alt="password icon"/>
                    <input type="password" placeholder="Password" id="password" value={password} onChange={e => setPassword(e.target.value)}/>
                </div>
            </div>
            <div className="submit-container">
                <a href="/sign-up">Don't have an account yet? Click here</a>
                <div className="submit" onClick={handleSubmit}>Submit</div>
            </div>
        </div>
    );
};

export default Login;