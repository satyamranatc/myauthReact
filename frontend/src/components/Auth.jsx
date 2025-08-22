import React from 'react'
import { useNavigate } from 'react-router-dom'
import axios from "axios"

export default function Auth({setisLoggedIn,setUserData}) {
    let navigate = useNavigate();


    async function handleSignIn(e) {
        e.preventDefault();
        let Res = await axios.post("http://localhost:5000/auth/signin",{
            username: e.target[0].value,
            password: e.target[1].value
        })

        if(Res.data.success){
            setisLoggedIn(true);
            setUserData(Res.data.userInfo);
            localStorage.setItem("userInfo",JSON.stringify(Res.data.userInfo));

            navigate("/profile");
        }
        
    }

  return (
    <div>
        <center>
            <h2>Auth</h2>
            <hr />

            <form onSubmit={handleSignIn}>
                <input type="text" placeholder='Username...' />
                <br />
                <br />
                <input type="password" placeholder='Password'/>
                <br />
                <button>Sign In</button>
            </form>

            
        </center>
    </div>
  )
}
