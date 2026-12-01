import React from "react";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import HomePage from "./Pages/HomePage";
import { BrowserRouter, Route, Routes } from "react-router-dom";

export default function App() {
  return (
    <>
      <BrowserRouter>
          <Navbar/>
            <Routes>
            <Route path="" element={<HomePage/>}/>
          </Routes>
          <Footer/>
      </BrowserRouter>
    </>
  );
}
