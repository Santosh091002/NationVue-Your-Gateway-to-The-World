import { useState } from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Country from "./pages/Country";
import Home from "./pages/Home";
import AppLayout from "./components/Layout/AppLayout";
import Error from "./pages/Error";
import CountryDetails from "./components/Layout/CountryDetails";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<AppLayout />}>
            <Route index element={<Home />}></Route>
            <Route path="about" element={<About />}></Route>
            <Route path="contact" element={<Contact />}></Route>
            <Route path="country" element={<Country />}></Route>
            <Route path="country/:id" element={<CountryDetails/>}></Route>
          </Route>
          <Route path="*" element={<Error/>}></Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
