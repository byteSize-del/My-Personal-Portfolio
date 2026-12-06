import { BrowserRouter, Routes, Route, Link } from "react-router";
import { Analytics } from "@vercel/analytics/react";
import Home from "./Pages/Home.jsx";
import About from "./Components/About.jsx";
import Contact from "./Components/Contact.jsx";
import Projects from "./Components/Project.jsx";
import Analytics from "./Components/Analytics.jsx"

function App() {
  return (
    <>
      <Analytics />
      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="/About" element={<About />}></Route>
        <Route path="/Contact" element={<Contact />}></Route>
        <Route path="/Project" element={<Projects />}></Route>
      </Routes>
      <Analytics />
    </>
  );
}

export default App
