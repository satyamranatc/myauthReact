import React,{useState,useEffect} from 'react'

import NavBar from "./components/NavBar.jsx"

import Home from "./page/Home.jsx"
import Service from "./page/Service.jsx"
import Profile from "./page/Profile.jsx"
import Auth from "./components/Auth.jsx"


import { BrowserRouter, Routes, Route,Navigate } from 'react-router-dom'


export default function App() {

  let [isLoggedIn,setisLoggedIn] = useState(false);
  let [userData,setUserData] = useState({});

  useEffect(()=>{

    let userInfo = localStorage.getItem("userInfo");
    if(userInfo){
      setisLoggedIn(true);
      setUserData(JSON.parse(userInfo));
    }

  },[])

  function PrivateRoute({children}){
    if(isLoggedIn){
      return children;
    }else{
      return <Navigate to="/auth" />
    }
  }

  return (
    <div>
      <BrowserRouter>
        <NavBar isLoggedIn = {isLoggedIn}  />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/service" element={
            <PrivateRoute>
              <Service />
            </PrivateRoute>
          } />
          <Route path="/profile" element={<Profile />} />
          <Route path="/auth" element={<Auth setisLoggedIn={setisLoggedIn} setUserData = {setUserData}   />} />
        
        </Routes>
      </BrowserRouter>
      
    </div>
  )
}
