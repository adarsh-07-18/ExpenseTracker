import React, { useState } from "react";
import Authlayout from "../../components/layouts/Authlayout";
import { Link, useNavigate } from "react-router-dom";
import Input from "../../components/Inputs/Input";
import { validateEmail } from "../../utils/helper"; 
import axiosInstance from "../../utils/axiosInstance";
import { API_PATHS } from "../../utils/apiPath";
import { UserContext } from "../../context/userContext";
import { useContext } from "react";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const {updateUser} = useContext(UserContext)

  const handlelogin = async (e) => {
    e.preventDefault();

    if (!validateEmail(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    if (!password) {
      setError("Enter a valid password");
      return;
    }
    setError("");

    //Login API call
   // Login API call
try {
  const response = await axiosInstance.post(API_PATHS.AUTH.LOGIN, { email, password });

  // Debugging logs
  console.log("Full Login Response:", response.data);
  console.log("Token from backend:", response.data?.token);
  console.log("User from backend:", response.data?.user);

  // Instead of destructuring directly, access safely
  const token = response.data?.token;
  const user = response.data?.user;

  if (token) {
    localStorage.setItem("token", token); // ✅ Save token
    updateUser(user);                     // ✅ Context update
    localStorage.setItem("user", JSON.stringify(user));
    navigate("/dashboard");
  } else {
    setError("Token not received from server!");
  }

} catch (error) {
  console.error("Login error:", error);

  if (error.response && error.response.data.message) {
    setError(error.response.data.message);
  } else {
    setError("Something went wrong. Please try again");
  }
}

  };
  return (
    <Authlayout>
      <div className="flex flex-col gap-3">
        <h3 className="text-xl font-semibold text-black">Welcome Back</h3>
        <p className="text-sm text-slate-700">
          Please enter your details to login
        </p>

        <form onSubmit={handlelogin}>
          <Input
            value={email}
            onChange={({ target }) => setEmail(target.value)}
            label="Email Address"
            placeholder="john@example.com"
            type="text"
          />
          <Input
            value={password}
            onChange={({ target }) => setPassword(target.value)}
            label="Password"
            placeholder="Min 8 Characters"
            type="password"
          />

          {error && <p className="text-red-500 text-xs pb-2.5">{error}</p>}

          <button type="submit" className="btn-primary">
            LOGIN
          </button>

          <p className="text-[13px] text-slate-800 mt-3">
            Don't have an account ?
            <Link className="font-medium text-primary underline" to="/signup">
              SignUp
            </Link>
          </p>
        </form>
      </div>
    </Authlayout>
  );
};

export default Login;
