import React, { useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import Login from "./pages/auth/Login";
import SignUp from "./pages/auth/SignUp";
import Income from "./pages/Dashboard/Income";
import Expense from "./pages/Dashboard/Expense";
import Home from "./pages/Dashboard/Home";
import UserProvider from "./context/userContext";
import {Toaster} from "react-hot-toast"

const App = () => {
  const [mode, setMode] = useState("light")

  const togglemode = ()=>{
    if(mode === "light"){
      document.body.style.backgroundColor = "#222441";
      document.body.style.color = "white";
      setMode("dark");
      
    }
    else{
      document.body.style.backgroundColor = "black";
      document.body.style.color = "black";
      setMode("light");
    }
  }

  return (
    <UserProvider>
    <div>
      <Router>
        <Routes>
          <Route path="/" element={<Login/>} />
          <Route path="/login" exact element={<Login />} />
          <Route path="/signup" exact element={<SignUp />} />
          <Route path="/dashboard" exact element={<Home />} />
          <Route path="/income" exact element={<Income />} />
          <Route path="/expense" exact element={<Expense />} />
        </Routes>
      </Router>
    </div>
    <Toaster
    toastOptions = {{
      className : "",
      style : {
        fontSize : "13px"
      }
    }}/>
    </UserProvider>
  );
};

export default App;

const Root = ()=>{
  const isAuthenticated = !!localStorage.getItem("token");
  return isAuthenticated ?(
    <Navigate to ="/dashboard" />
  ):(
    <Navigate to = "/login" />
  )

}