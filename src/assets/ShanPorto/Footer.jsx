import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUser } from "@fortawesome/free-solid-svg-icons";
import { faInstagram, faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { faFacebook } from "@fortawesome/free-brands-svg-icons";
const Footer = () => (
  <footer className="bg-[#7d6ba3] text-[#ffffff] text-center px-9 border-t-4  border-b-4 border-black ">
    <h3 className="text-2xl font-extrabold">
      Designing with Logic, building with Passion
    </h3><div className="flex justify-center gap-14 pt-9">
    <p className="font-semibold text-sm">©2025 Shan. | | All rights reserved.</p>
    <div>
    <p>
      Email me :{" "}
      <a
        className="text-blue-800  hover:text-2xl"
        href="mailto:shankhaling@email.com"
      >
        shankhaling@email.com
      </a>
    </p>
    <div className="flex text-center justify-center gap-4 text-xl font-bold pt-4 ">
      <p>CONTACT ME :</p>
      
      <a href="tel:+977-9810487868"><FontAwesomeIcon
        className="hover:text-4xl hover:text-blue-700"
        icon={faWhatsapp}
      /></a>
      <a href="https://www.instagram.com/shan_khaling/">
      
      <FontAwesomeIcon
        className="hover:text-4xl hover:text-blue-700"
        icon={faInstagram}
      ></FontAwesomeIcon></a>
      <a href="https://www.facebook.com/prashan.khaling.rai">
      <FontAwesomeIcon
        className="hover:text-4xl hover:text-blue-700"
        icon={faFacebook}
      ></FontAwesomeIcon></a>
      </div>
      </div>
    </div>
  </footer>
);
export default Footer;
