import React, { useState } from "react";
import Authlayout from "../../components/layouts/Authlayout";
import { Link, useNavigate } from "react-router-dom";
import Input from "../../components/Inputs/Input";
import { validateEmail } from "../../utils/helper";
import ProfilePhotoSelector from "../../components/Inputs/ProfilePhotoSelector";
import axiosInstance from "../../utils/axiosInstance";
import { API_PATHS } from "../../utils/apiPath";
import { useContext } from "react";
import { UserContext } from "../../context/userContext";
import uploadImage from "../../utils/uploadImage";

const Signup = () => {
  const [profilepic, setProfilePic] = useState(null);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const { updateUser } = useContext(UserContext);

  const handlesignup = async (e) => {
  e.preventDefault();
  let profileImageUrl = "";

  if (!fullName) {
    setError("Please enter your name.");
    return;
  }
  if (!validateEmail(email)) {
    setError("Please enter a valid email address.");
    return;
  }
  if (!password) {
    setError("Enter a valid password");
    return;
  }

  setError("");
  try {
    // Upload image if present
    if (profilepic) {
      const imgUploadRes = await uploadImage(profilepic);
      profileImageUrl = imgUploadRes.imageUrl || "";
    }

    const response = await axiosInstance.post(API_PATHS.AUTH.REGISTER, {
      fullName,
      email,
      password,
      profileImageUrl,
    });

    console.log("Signup response:", response.data);

   const { token, id, fullName: savedFullName, email: savedEmail, profileImageUrl: savedImg } = response.data;

if (token) {
  localStorage.setItem("token", token);
  updateUser({ id, fullName: savedFullName, email: savedEmail, profileImageUrl: savedImg });
  navigate("/dashboard");
}

  } catch (error) {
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
        <h3 className="text-xl font-semibold text-black">Create an Account</h3>
        <p className="text-xs text-slate-700 mt-[5px] mb-6">
          Join us today by entering your details below
        </p>

        <form onSubmit={handlesignup}>
          <ProfilePhotoSelector image={profilepic} setImage={setProfilePic} />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              value={fullName}
              onChange={({ target }) => setFullName(target.value)}
              label="Full Name"
              placeholder="john"
              type="text"
            />
            <Input
              value={email}
              onChange={({ target }) => setEmail(target.value)}
              label="Email Address"
              placeholder="john@example.com"
              type="text"
            />
            <div className="col-span-2">
              <Input
                value={password}
                onChange={({ target }) => setPassword(target.value)}
                label="Password"
                placeholder="Min 8 Characters"
                type="password"
              />
              {error && <p className="text-red-500 text-xs pb-2.5">{error}</p>}
              <button type="submit" className="btn-primary">
                SIGN UP
              </button>

              <p className="text-[13px] text-slate-800 mt-3">
                Already have an account ?
                <Link
                  className="font-medium text-primary underline"
                  to="/login"
                >
                  Login
                </Link>
              </p>
            </div>
          </div>
        </form>
      </div>
    </Authlayout>
  );
};

export default Signup;
