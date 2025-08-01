import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import Home from "./assets/ShanPorto/Home";
import Skills from "./assets/ShanPorto/Skills.jsx";
import Footer from "./assets/ShanPorto/Footer.jsx";
import AboutMe from "./assets/ShanPorto/AboutME.jsx";
import SkillsSection from "./assets/ShanPorto/Myskills.jsx";
import Blogs from "./assets/ShanPorto/Blogs.jsx";


createRoot(document.getElementById("root")).render(
  <StrictMode>
    <div>
      {<Home></Home>}
      <AboutMe></AboutMe>
      <SkillsSection></SkillsSection>
   <Blogs></Blogs>
      <Footer></Footer>
    </div>
  </StrictMode>
);
