import React, { useState } from "react";
import authprof from "../../assets/images/authprof.jpg";

const Authlayout = ({ children }) => {
  const [mode, setMode] = useState("light");

  const togglemode = () => {
    if (mode === "light") {
      setMode("dark");
    } else {
      setMode("light");
    }
  };

  return (
    <div
      className={`flex min-h-screen ${
        mode === "light" ? "bg-white text-black" : "bg-[#222441] text-white"
      } transition-colors duration-500`}
    >
      {/* Left Side */}
      <div className="flex-1 px-12 pt-8 pb-12">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-lg font-medium">LakshmiTracker</h2>
          <button
            type="button"
            className="px-4 py-2 bg-blue-500 text-white font-semibold rounded hover:bg-blue-600 transition"
            onClick={togglemode}
          >
            {mode === "light" ? "Dark Mode" : "Light Mode"}
          </button>
        </div>

        {children}
      </div>

      {/* Right Side Image */}
      <div className="hidden md:flex md:items-center md:justify-center flex-1">
        <img src={authprof} alt="Auth Profile" className="max-w-full h-auto" />
      </div>
    </div>
  );
};

export default Authlayout;
