import React from "react";
import { Link } from "react-router-dom";
import "../assets/style/style.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min";
import icon from "../assets/images/icon.jpg";
import image16 from "../assets/images/p11.jpg";
import image17 from "../assets/images/p12.jpg";
import image18 from "../assets/images/p13.jpg";
import image19 from "../assets/images/p14.jpg";
import image20 from "../assets/images/p15.jpg";
import image21 from "../assets/images/p16.jpg";
import image22 from "../assets/images/p17.jpg";
import image23 from "../assets/images/p18.jpg";

function Home() {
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
   <section class="hero-section text-center py-5 mt-3" style={{ background: "#66a7dc" }}>

<div class="container">

<h1 class="hero-title text-danger">Pure Water for Healthy Life</h1>

<p class="hero-text text-danger">
Advanced water filtration systems to provide clean and safe drinking water.
</p>


</div>

</section>


<section class="py-5">

<div class="container">

<h2 class="section-title">Water Filter Accessories</h2>

<div class="row g-4">


<div class="col-lg-3 col-md-6">
<div class="card accessory-card" style={{ background: "#bce986" }}>

<img src={image16} class="card-img-top"/>

<div class="card-body text-center">
<h5>Pre Filter</h5>
<p>Removes sand, dust and large particles from water.</p>
<button class="btn btn-view bg-danger text-white">View Details</button>
</div>

</div>
</div>


<div class="col-lg-3 col-md-6">
<div class="card accessory-card" style={{ background: "#bce986" }}>

<img src={image17} class="card-img-top"/>

<div class="card-body text-center">
<h5>Sediment Filter</h5>
<p>Removes mud, rust and suspended particles.</p>
<button class="btn btn-view bg-danger text-white">View Details</button>
</div>

</div>
</div>


<div class="col-lg-3 col-md-6">
<div class="card accessory-card" style={{ background: "#bce986" }}>

<img src={image18} class="card-img-top"/>

<div class="card-body text-center">
<h5>Carbon Filter</h5>
<p>Removes chlorine and improves water taste.</p>
<button class="btn btn-view bg-danger text-white">View Details</button>
</div>

</div>
</div>


<div class="col-lg-3 col-md-6">
<div class="card accessory-card" style={{ background: "#bce986" }}>

<img src={image19} class="card-img-top"/>

<div class="card-body text-center">
<h5>RO Membrane</h5>
<p>Main filter removing salts and harmful chemicals.</p>
<button class="btn btn-view bg-danger text-white">View Details</button>
</div>

</div>
</div>

<div class="col-lg-3 col-md-6">
<div class="card accessory-card" style={{ background: "#bce986" }}>

<img src={image20} class="card-img-top"/>

<div class="card-body text-center">
<h5>UV Lamp</h5>
<p>Kills bacteria and viruses using UV technology.</p>
<button class="btn btn-view bg-danger text-white">View Details</button>
</div>

</div>
</div>


<div class="col-lg-3 col-md-6">
<div class="card accessory-card" style={{ background: "#bce986" }}>

<img src={image21} class="card-img-top"/>

<div class="card-body text-center">
<h5>Booster Pump</h5>
<p>Improves water pressure for RO purification.</p>
<button class="btn btn-view bg-danger text-white">View Details</button>
</div>

</div>
</div>

<div class="col-lg-3 col-md-6">
<div class="card accessory-card" style={{ background: "#bce986" }}>

<img src={image22} class="card-img-top"/>

<div class="card-body text-center">
<h5>Mineral Cartridge</h5>
<p>Adds healthy minerals like calcium and magnesium.</p>
<button class="btn btn-view bg-danger text-white">View Details</button>
</div>

</div>
</div>


<div class="col-lg-3 col-md-6">
<div class="card accessory-card"style={{ background: "#bce986" }}>

<img src={image23} class="card-img-top"/>

<div class="card-body text-center">
<h5>Filter Faucet Tap</h5>
<p>Special tap used for purified drinking water.</p>
<button class="btn btn-view bg-danger text-white">View Details</button>
</div>

</div>
</div>

</div>
</div>

</section>



<section class="py-5">

<div class="container">

<h2 class="faq-title">Frequently Asked Questions</h2>

<div class="accordion" id="faqAccordion">


<div class="accordion-item">
<h2 class="accordion-header">
<button class="accordion-button" data-bs-toggle="collapse" data-bs-target="#faq1">
What is a water filter?
</button>
</h2>

<div id="faq1" class="accordion-collapse collapse show">
<div class="accordion-body">
A water filter removes impurities such as dust, chemicals, and bacteria to provide clean and safe drinking water.
</div>
</div>
</div>


<div class="accordion-item">
<h2 class="accordion-header">
<button class="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#faq2">
Which water purifier is best for home?
</button>
</h2>

<div id="faq2" class="accordion-collapse collapse">
<div class="accordion-body">
RO + UV water purifiers are commonly recommended for homes because they remove dissolved salts and kill bacteria.
</div>
</div>
</div>


<div class="accordion-item">
<h2 class="accordion-header">
<button class="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#faq3">
How often should water filters be changed?
</button>
</h2>

<div id="faq3" class="accordion-collapse collapse">
<div class="accordion-body">
Most water filters should be replaced every 6–12 months depending on usage and water quality.
</div>
</div>
</div>


<div class="accordion-item">
<h2 class="accordion-header">
<button class="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#faq4">
What is the difference between RO and UV filters?
</button>
</h2>

<div id="faq4" class="accordion-collapse collapse">
<div class="accordion-body">
RO filters remove dissolved salts and heavy metals, while UV filters kill bacteria and viruses using ultraviolet light.
</div>
</div>
</div>


<div class="accordion-item">
<h2 class="accordion-header">
<button class="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#faq5">
Do water purifiers need electricity?
</button>
</h2>

<div id="faq5" class="accordion-collapse collapse">
<div class="accordion-body">
RO and UV purifiers require electricity, but gravity and UF water filters can work without electricity.
</div>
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

export default Home;