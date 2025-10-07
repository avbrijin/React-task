import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Why from "./pages/Why.jsx";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
    <Header/>
      <Routes>
         <Route path="/" element={<App />}></Route>
        <Route path="/why" element={<Why />}></Route>
      </Routes>
      <Footer/>
    </BrowserRouter>
  </StrictMode>
);
