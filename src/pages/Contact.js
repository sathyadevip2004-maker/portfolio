import React from "react";
import "./Contact.css";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import profile from "../assets/profile.jpg";
import { IoCall } from "react-icons/io5";

function Contact() {
  return (
    <div className="contact-wrapper">
      {/* LEFT SIDE: Contact Info */}
      <div className="contact-left">
        <h1>Contact Me</h1>
        <div className="contact-info">
          <a href="mailto:sathyadevi.p2004@gmail.com">
            <FaEnvelope className="contact-icon" /> sathyadevi.p2004@gmail.com
          </a>

          <a href="tel:+916374151714">
            <IoCall className="contact-icon" /> +91 6374151714
          </a>

          <a
            href="https://github.com/sathyadevip2004-maker"
            target="_blank"
            rel="noreferrer"
          >
            <FaGithub className="contact-icon" /> GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/sathyadevi-padmanaban-548149238?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app "
            target="_blank"
            rel="noreferrer"
          >
            <FaLinkedin className="contact-icon" /> LinkedIn
          </a>
        </div>
      </div>

      {/* RIGHT SIDE: Profile Image */}
      <div className="contact-right">
        <img src={profile} alt="profile" className="profile-img" />
      </div>
    </div>
  );
}

export default Contact;
