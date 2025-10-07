import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Header from "./components/Header";
import { Link, Route, Routes } from "react-router-dom";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <section className="hero">
        <h2>Welcome to the React World 🌎</h2>
        <p>
          React.js, commonly known as React, is a free and open-source
          JavaScript library for building user interfaces. It is maintained by
          Meta (formerly Facebook) and a community of individual developers and
          companies.
        </p>
        <button className="btn">Learn More</button>
      </section>
      <ul>
        <li>
          <Link to={"/why"}>Why we need to use React</Link>
        </li>
        <li>
    
          <Link to={"/Features"}>React Features</Link>
        </li>
        <li>
         
          <Link to={"/why"}>Why we need to use React</Link>
        </li>
        <li>
          <Link to={"/why"}>Why we need to use React</Link>
        </li>
        <li>
          <Link to={"/why"}>Why we need to use React</Link>
        </li>
      </ul>
    </>
  );
}

export default App;
