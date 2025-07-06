import Navbar from '../components/navBar/Navbar.tsx';
import {useEffect, useState} from "react";

const BASE_URL = "http://localhost:3000/api1/";




const Account = () => {

    const [userData, setUserData] = useState({ name: '', email: '' });

    useEffect(() => {
        const fetchUserData = async () => {
            try{
                const response = await fetch(`${BASE_URL}/auth/users/me`, {
                    method: "GET",
                    credentials: "include"
                })
                if (!response.ok) {
                    const errortext = await response.text();
                    alert("Error loading User data " + errortext);
                    return;
                }
                const data = await response.json();
                setUserData({ name: data.name, email: data.email });
        }catch(error){
                console.error("Error loading User data :", error);
            }
        }
        fetchUserData();
    }, []);


    const deleteAccount = async () => {
        try {
            const response = await fetch(`${BASE_URL}/users/me`, {
                method: "DELETE",
                credentials: "include"
            });

            if (!response.ok) {
                const errortext = await response.text();
                alert("Error while deleting: " + errortext);
                return;
            }

            alert("Konto wurde gelöscht.");
            window.location.href = "http://localhost:5173/sign-up";

        } catch (error) {
            console.error("Error while deleting:", error);
        }
    };


    return (
        <div className="account">
            <Navbar />

            <form className="accountForm" onSubmit={(e) => e.preventDefault()}>
                <h2>Account</h2>

                <label htmlFor="username">Username</label>
                <textarea
                    id="username"
                    value={userData.name}
                    readOnly
                ></textarea>

                <label htmlFor="email">E-Mail</label>
                <textarea
                    id="email"
                    value={userData.email}
                    readOnly
                ></textarea>

                <button type="button" className="deleteButton" onClick={deleteAccount}>
                    Account löschen
                </button>
            </form>
        </div>
    );
};

export default Account;