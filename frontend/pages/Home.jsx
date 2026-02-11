import React from "react";
import Hero from "../components/Hero";
import Technologies from "../components/Technologies";
import "../styles/Home.css";
import { toast } from "react-toastify";
import axios from "axios";
import { Context } from "../main";
import { Navigate, useNavigate } from "react-router-dom";
import Footer from "../components/Footer";

const Home = () => {
  const { isAuthenticated, setIsAuthenticated, user, setUser } = React.useContext(Context);
  const navigate = useNavigate();

  const logout = async () => {
    try {
      const response = await axios.get("/api/auth/logout");
      setIsAuthenticated(false);
      setUser(null);
      toast.success(response.data.message || "Logged out successfully");
      navigate("/login");
    } catch (error) {
      console.error("Logout failed:", error);
      toast.error("Logout failed");
    }
  };

  if (!isAuthenticated) {
    return <Navigate to="/auth" replace />;
  }

  return (
    <section className="home">
      <Hero logout={logout} />
      <Technologies />
      <Footer />
    </section>
  );
};

export default Home;
