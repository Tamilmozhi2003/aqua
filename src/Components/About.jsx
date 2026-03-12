import React from 'react';
import { Link } from 'react-router-dom';
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import icon from '../assets/images/icon.jpg';
import image24 from "../assets/images/about.jpg";

function About() {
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
                
      
              <li className="nav-item mx-2 mb-2 px-2">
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
<section class="about-section py-5">

<div class="container">

<h2 class="text-center mb-5">About Our Water Filters</h2>

<div class="row align-items-center">


<div class="col-lg-4 col-md-12">
<div class="about-content">
<h4>Company Introduction</h4>
<p>
We provide advanced water purification systems that deliver
clean and healthy drinking water for every home.
Our technology removes harmful chemicals and bacteria.
</p>

<h4>Our Mission</h4>
<p>
Our mission is to provide safe and pure drinking water
using modern filtration technologies.
</p>
</div>
</div>


<div class="col-lg-4 col-md-12 text-center">
<img src={image24} class="img-fluid about-img"/>
</div>


<div class="col-lg-4 col-md-12">
<div class="about-content">
<h4>Why Choose Us</h4>
<p>
Our filters use RO, UV and UF purification systems
to remove impurities and improve water quality.
</p>

<h4>Our Vision</h4>
<p>
Our vision is to become a trusted leader in water
purification and provide clean water for everyone.
</p>
</div>
</div>

</div>

</div>

</section>







<section class="why-section py-5">

<div class="container">

<h2 class="text-center mb-5">Why Choose Our Water Filters</h2>

<div class="row g-4 text-center">

<div class="col-md-4">
<div class="why-card">
<h5>Advanced Technology</h5>
<p>Our filters use modern RO, UV, and UF technologies to purify water effectively.</p>
</div>
</div>

<div class="col-md-4">
<div class="why-card">
<h5>Safe & Healthy Water</h5>
<p>Removes harmful chemicals, bacteria, and impurities for safe drinking water.</p>
</div>
</div>

<div class="col-md-4">
<div class="why-card">
<h5>Affordable Price</h5>
<p>We provide high quality water filters at budget-friendly prices.</p>
</div>
</div>

</div>

</div>

</section>









<section class="team-section py-5">

<div class="container">

<h2 class="text-center mb-5">Our Team</h2>

<div class="row g-4 text-center">

<div class="col-lg-3 col-md-6">
<div class="team-card">
<img src="https://randomuser.me/api/portraits/men/32.jpg"/>
<h5>Raj Kumar</h5>
<p>Founder</p>
</div>
</div>

<div class="col-lg-3 col-md-6">
<div class="team-card">
<img src="https://randomuser.me/api/portraits/women/44.jpg"/>
<h5>Anita Sharma</h5>
<p>Product Manager</p>
</div>
</div>

<div class="col-lg-3 col-md-6">
<div class="team-card">
<img src="https://randomuser.me/api/portraits/men/22.jpg"/>
<h5>Vikram Singh</h5>
<p>Technical Expert</p>
</div>
</div>

<div class="col-lg-3 col-md-6">
<div class="team-card">
<img src="https://randomuser.me/api/portraits/women/65.jpg"/>
<h5>Pooja Verma</h5>
<p>Customer Support</p>
</div>
</div>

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

export default About;