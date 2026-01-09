import React from 'react'
import footerContact from "../../api/footerApi.json";
import { MdPlace } from 'react-icons/md';
import { IoCallSharp } from 'react-icons/io5';
import { TbMailPlus } from 'react-icons/tb';
import { NavLink } from 'react-router-dom';
const Footer = () => {

  const footerIcon = {
      MdPlace: <MdPlace/>,
      IoCallSharp:<IoCallSharp/>,
      TbMailPlus:<TbMailPlus/>,

  };
  return (
    <>
      <footer className="footer-section">
        <div className="container grid grid-three-cols ">
          {
            footerContact.map((data) => {
              const { id,icon, title, detail } = data;
              return (
               
                  <div className="footer-contact" key={id}>
                    <div className="icon">{footerIcon[icon]}</div>
                    <div className="footer-contact-text">
                      <p>{title}</p>
                      <p>{detail}</p>
                    </div>
                  </div>
            
              )})


          }
        </div>

        {/* chat gpt footer */}
        <footer className="afooter">
      <div className="afooter-container">

        {/* Logo / About */}
        <div className="afooter-section">
          <h3 className="afooter-title">MyWebsite</h3>
          <p className="afooter-text">
            Connecting people through technology and innovation.
          </p>
        </div>

        {/* Navigation Links */}
        <div className="afooter-section">
          <h4 className="afooter-heading">Quick Links</h4>
          <nav className="afooter-nav">
            <NavLink to="/" className="afooter-link">Home</NavLink>
            <NavLink to="/about" className="afooter-link">About</NavLink>
            <NavLink to="/contact"  className="afooter-link">Contact</NavLink>
          </nav>
        </div>

        {/* Social Media */}
        <div className="afooter-section">
          <h4 className="afooter-heading">Follow Us</h4>
          <div className="afooter-social">
            <a href="https://facebook.com" target="_blank" className="afooter-social-link">Facebook</a>
            <a href="https://instagram.com" target="_blank" className="afooter-social-link">Instagram</a>
            <a href="https://github.com/hemu2424" target="_blank" className="afooter-social-link">Github</a>
            <a href="https://www.linkedin.com/in/himanshu-poriya-1539282b1/" target="_blank"  className="afooter-social-link">LinkedIn</a>
          </div>
        </div>

      </div>

      <div className="afooter-bottom">
        <p className="afooter-copy">
          © 2026 MyWebsite. All rights reserved.
        </p>
      </div>
    </footer>
      </footer>

    </>
  )
}

export default Footer