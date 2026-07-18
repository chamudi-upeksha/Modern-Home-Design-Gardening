import React from 'react';
import { useLocation } from 'react-router-dom';

const Navbar = () => {
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <nav className="navbar navbar-expand-lg">
        <div className="container">
            {/* Logo */}
            <a className="logo" href="/"> 
                <img src="/img/logo.png" alt="MODERN-HOME-DESIGN-&-GARDENING-Logo" /> 
            </a>
            
            <button className="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarSupportedContent"
                aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation"> 
                <span className="icon-bar"><i className="ti-line-double"></i></span> 
            </button>
            
            {/* Navbar links */}
            <div className="collapse navbar-collapse" id="navbarSupportedContent">
                <ul className="navbar-nav ml-auto">
                    <li className="nav-item"><a className={`nav-link ${location.pathname === '/' ? 'active' : ''}`} href="/" data-scroll-nav="0">Home</a></li>
                    <li className="nav-item"><a className="nav-link" href={isHome ? "#about" : "/#about"} data-scroll-nav="1">About</a></li>
                    <li className="nav-item"><a className={`nav-link ${location.pathname === '/projects' ? 'active' : ''}`} href="/projects" data-scroll-nav="2">Projects</a></li>
                    <li className="nav-item"><a className="nav-link" href={isHome ? "#services" : "/#services"} data-scroll-nav="3">Services</a></li>
                    <li className="nav-item"><a className="nav-link" href={isHome ? "#contact" : "/#contact"} data-scroll-nav="7">Contact</a></li>
                    <li className="nav-item"><a className={`nav-link ${location.pathname === '/admin/login' ? 'active' : ''}`} href="/admin/login">Login</a></li>
                </ul>
            </div>
        </div>
    </nav>
  );
};

export default Navbar;
