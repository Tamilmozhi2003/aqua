import React from 'react';
import { Link } from 'react-router-dom';
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import icon from '../assets/images/icon.jpg';

function Contact() {
  return (
    <>
      
      <nav
        className="navbar navbar-expand-lg px-4 shadow-sm"
        style={{ backgroundColor: 'hsl(208, 50%, 65%)' }}
      
      >
        <div className="container-fluid">
          {/* Brand Logo + Text */}
          <Link className="navbar-brand text-white fw-bold d-flex align-items-center" to="/">
            <img
              src={icon}
              alt="logo"
              className="img-fluid me-2"
              loading="eager"
              style={{ width: "45px", height: "45px", borderRadius: "8px" }}
            />
AQUAPURE
          </Link>
      
          {/* Toggler */}
          <button
            className="navbar-toggler bg-white mx-2"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#mainNavbar"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
      
          {/* Menu Items */}
           <div className="collapse navbar-collapse justify-content-end" id="mainNavbar">
          <ul className="navbar-nav align-items-lg-center">
                                  <li className="nav-item mx-2">
                                    <Link to="/" className="nav-link text-black d-flex align-items-center">Home</Link>
                                  </li>
                               <li className="nav-item mx-2">
                                    <Link to="/Products" className="nav-link text-black d-flex align-items-center">Filters</Link>
                                  </li>
                                  <li className="nav-item mx-2">
                                    <Link to="/About" className="nav-link text-black d-flex align-items-center">About</Link>
                                  </li>
                                  <li className="nav-item mx-2">
                                    <Link to="/Book" className="nav-link text-black d-flex align-items-center">Accessories</Link>
                                  </li>
                                  
                                   <li className="nav-item mx-2">
                                    <Link to="/Contact" className="nav-link text-black d-flex align-items-center">get in Touch</Link>
                                  </li>             
      
              <li className="nav-item mx-2  mb-2 px-2">
                <form className="d-flex" role="search">
                  <input
                    className="form-control"
                    type="search"
                    placeholder="Search..."
                    aria-label="Search"
                  />
                 
                </form>
              
      </li>
     
              
      
              {/* Login Button */}
              <li className="nav-item mx-2">
                <Link
                  to="/login"
                  className="btn btn-primary fw-bold  px-3 py-1 d-flex align-items-center"
                >
                  Login
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>
  <section className="py-5 mt-5 mb-5" style={{ backgroundColor: "#cceeff" }}>

<div className="container d-flex justify-content-center align-items-center vh-100">

<div className="card signup-card p-4" style={{ width: "350px" }}>

<h3 className="text-center title mb-4">💧 AquaPure Sign Up</h3>

<form>

<div className="mb-3">
<label className="form-label">Full Name</label>
<input type="text" className="form-control" placeholder="Enter your name"/>
</div>

<div className="mb-3">
<label className="form-label">Email</label>
<input type="email" className="form-control" placeholder="Enter your email"/>
</div>

<div className="mb-3">
<label className="form-label">Password</label>
<input type="password" className="form-control" placeholder="Create password"/>
</div>

<div className="mb-3">
<label className="form-label">Confirm Password</label>
<input type="password" className="form-control" placeholder="Confirm password"/>
</div>

<div className="d-grid">
<Link to="/login" className="btn btn-primary">Sign Up</Link>
</div>

<p className="text-center mt-3">
Already have an account? <Link to="/login">Login</Link>
</p>

</form>

</div>

</div>

</section>
<footer class="pt-5 pb-3" style={{ background: "linear-gradient(45deg,#0077b6,#00b4d8)" }}>

<div class="container">

<div class="row g-4 text-center">



<div class="col-lg-4 col-md-6">
<h4 class="footer-logo">💧 AquaPure</h4>

<p>
AquaPure provides advanced water purification systems that ensure
safe, clean, and healthy drinking water for every home.
</p>

<div class="social-icons">
<i class="bi bi-facebook"></i>
<i class="bi bi-instagram"></i>
<i class="bi bi-twitter"></i>
<i class="bi bi-youtube"></i>
</div>
</div>




<div class="col-lg-3 col-md-6">

<h5>Our Services</h5>

<div class="footer-item">
<i class="bi bi-droplet"></i>
<span>RO Water Purification</span>
</div>

<div class="footer-item">
<i class="bi bi-shield-check"></i>
<span>UV Water Protection</span>
</div>

<div class="footer-item">
<i class="bi bi-tools"></i>
<span>Filter Installation</span>
</div>

<div class="footer-item">
<i class="bi bi-wrench"></i>
<span>Maintenance Service</span>
</div>

</div>




<div class="col-lg-3 col-md-6">

<h5>Contact Information</h5>

<div class="footer-item">
<i class="bi bi-geo-alt"></i>
<span>Bangalore, Karnataka</span>
</div>

<div class="footer-item">
<i class="bi bi-telephone"></i>
<span>+91 98765 43210</span>
</div>

<div class="footer-item">
<i class="bi bi-envelope"></i>
<span>support@aquapure.com</span>
</div>

<div class="footer-item">
<i class="bi bi-clock"></i>
<span>Mon - Sat : 9 AM - 6 PM</span>
</div>

</div>



<div class="col-lg-2 col-md-6">

<h5>Water Benefits</h5>

<div class="footer-item">
<i class="bi bi-heart-pulse"></i>
<span>Healthy Life</span>
</div>

<div class="footer-item">
<i class="bi bi-cup-straw"></i>
<span>Fresh Taste</span>
</div>

<div class="footer-item">
<i class="bi bi-droplet-half"></i>
<span>Pure Water</span>
</div>

<div class="footer-item">
<i class="bi bi-emoji-smile"></i>
<span>Better Lifestyle</span>
</div>

</div>

</div>

<hr/>

<p class="text-center mb-0">
© 2026 AquaPure. All Rights Reserved.
</p>

</div>

</footer>
      </>
  );
}

export default Contact;