import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from "./App.jsx";
import SignIn from "./SignIn.jsx";
import SignUp from "./SignUp.jsx";
import Browsing from "./Browsing.jsx"; 
import "./index.css";
import EmailVerified from "./EmailVerified";



ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>

    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/browsing" element={<Browsing />} />
        <Route path="/email-verified" element={<EmailVerified />} />

      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
