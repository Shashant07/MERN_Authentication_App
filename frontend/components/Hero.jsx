import React, { useContext } from "react";
import "../styles/Hero.css";
import { Context } from "../main";

const Hero = ({ logout }) => {
  const { user } = useContext(Context);

  return (
    <div className="hero-section" style={{ background: "white" }}>
      <div className="hero-center" style={{ textAlign: "center", margin: "auto" }}>
        <h4>Hello, <span>{user ? user.name : "Developer"}</span></h4>
        <h1 style={{ padding: "10px" }}>MERN Stack Authentication System</h1>
        <p style={{ textAlign: "center", margin: "auto", padding: "10px 0" }}>
          A modern authentication solution built using the MERN stack, designed to handle user login, registration, OTP verification, and secure access using JWT. Built with real-world security practices and scalable architecture in mind.
        </p>
        <button style={{ position: "static", textAlign: "center", margin: "auto", }} onClick={logout}>Logout</button>
      </div>

    </div>
  );
};

export default Hero;
