import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUser } from "@fortawesome/free-solid-svg-icons";
import { faInstagram } from "@fortawesome/free-brands-svg-icons";
import { faFacebook } from "@fortawesome/free-brands-svg-icons";

import Navbar from "./Navbar";
const Home = () => (
  <div className="bg-[#d8cfe8] pt-46 border-b-2 border-black min-h-screen w-screen flex justify-center">
    {/* this is for main container */}
    <div id="homepage" className="bg-[#cabde6] text-center">
      {/* more content */}
    </div>
    <Navbar></Navbar>

    <div className="">
      {/* 2nd container */}
      <div className="pb-9">
        {/* for text */}
        <h1 className="text-4xl font-extrabold text-[#560fa2e3]">
          WELLCOME TO MY{" "}
        </h1>
        <h1 className="text-6xl font-bold  text-[#2d2d2d]">PORTFILO WEBSITE</h1>
      </div>
      <div className="text-xl flex gap-7 pb-4">
  
        <a href="https://www.instagram.com/shan_khaling/">
        <FontAwesomeIcon
          className="hover:text-4xl border-2 px-2 py-2 rounded-4xl hover:text-blue-700"
          icon={faInstagram}
        ></FontAwesomeIcon></a>
         <a href="https://www.facebook.com/prashan.khaling.rai">
        <FontAwesomeIcon
          className="hover:text-4xl border-2 px-2 py-2 rounded-4xl hover:text-blue-700"
          icon={faFacebook}
        ></FontAwesomeIcon></a>
      </div>
      <button
        onClick={() => {
          document
            .getElementById("About")
            .scrollIntoView({ behavior: "smooth" });
        }}
        className="px-4 py-2 bg-[#4e148b] text-white rounded-xl hover:text-green-200 "
      >
        See More
      </button>
    </div>
  </div>
);

export default Home;
