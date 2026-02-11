import React from "react";
import "../styles/Technologies.css";

const techData = [
  {
    name: "React",
    image: "https://cdn.worldvectorlogo.com/logos/react-2.svg",
    description:
      "React is a powerful JavaScript library for building dynamic and responsive UIs.",
  },
  {
    name: "Node.js",
    image: "https://cdn.worldvectorlogo.com/logos/nodejs-icon.svg",
    description:
      "Node.js is a scalable JavaScript runtime for fast, server-side applications.",
  },
  {
    name: "Express.js",
    image: "https://cdn.worldvectorlogo.com/logos/express-109.svg",
    description:
      "Express.js simplifies building robust APIs with Node.js and minimal setup.",
  },
  {
    name: "MongoDB",
    image: "https://cdn.worldvectorlogo.com/logos/mongodb-icon-1.svg",
    description:
      "MongoDB is a flexible, JSON-based NoSQL database for modern applications.",
  },
];

const Technologies = () => {
  return (
    <section className="technologies-section">
      <h2 className="technologies-title">About the Project</h2>
      <div className="technologies-container">
        <p>This MERN Authentication System demonstrates how to implement secure and production-ready authentication workflows in full-stack web applications. It supports email and OTP-based verification, protected routes, and token-based authorization while maintaining a clean and extensible codebase.</p>
        <p>Ideal for developers looking to understand real-world authentication patterns or integrate a reliable auth system into their own applications.</p>
      </div>
    </section>
  );
};

export default Technologies;
