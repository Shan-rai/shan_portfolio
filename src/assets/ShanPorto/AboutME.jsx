import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faInstagram } from "@fortawesome/free-brands-svg-icons";
import { faFacebook } from "@fortawesome/free-brands-svg-icons";
import { faUser } from "@fortawesome/free-solid-svg-icons";
const AboutMe = () => (
  <div className=" border-b-2  border-black min-h-screen min-w-screen">
    <div id="About" className="bg-[#cabde6] text-center">
      <h2 className="text-2xl font-bold text-blue-50">About Me</h2>
      {/* more content */}
    </div>
    <div className="m-12 pr-12  flex">
      <div className="ml-28">
        <h1 className="text-6xl font-bold">YOO, </h1>
        <h1 className="text-4xl font-bold  ">I'm Shan!</h1>
        <p className="font-semibold text-2xl ">
          I,m a passionate BCA student at Birat Kshitiz College, with a growing
          intrest in full-stack development and solving real-world peoblems
          using technology.
        </p>
        <div className="text-2xl pt-4 pb-4">
          <a href="https://www.instagram.com/shan_khaling/">
        <FontAwesomeIcon
                className="hover:text-4xl hover:text-blue-700"
                icon={faInstagram}
              ></FontAwesomeIcon>
              </a>
                    <a href="https://www.facebook.com/prashan.khaling.rai">
              <FontAwesomeIcon
                className="hover:text-4xl hover:text-blue-700"
                icon={faFacebook}
              ></FontAwesomeIcon></a>
              </div>
                    <a className="border-2 rounded-xl px-4 font-semibold hover:text-emerald-600" href="tel:+977-9810487868 ">
                      SEND MESSAGE
       </a>
      </div>
      <div className=" overflow-hidden blur-xs hover:blur-none transition-all duration-300 ">
        <img src="image/shan.jpg" alt="" className="rounded-full " />
      </div>
    </div > 
    <div className="pt-48">
      <p className="font-semibold text-sm  text-center  ">©2025 Shan. | | All rights reserved.</p>
      </div>
  </div>
);
export default AboutMe;
