import React from "react";
import { Link } from "react-router-dom";
import "../assets/style/style.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min";
import icon from "../assets/images/icon.jpg";

import image1 from "../assets/images/home1.jpg";
import image2 from "../assets/images/img1.jpg";
import image3 from "../assets/images/img2.jpg";
import image4 from "../assets/images/img3.jpg";
import service from "../assets/images/img4.jpg";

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
     


<div className="text-white">
  <section
    className="text-center text-white d-flex align-items-center justify-content-center"
    style={{
      backgroundImage: `url(${image1})`,
      backgroundSize: "cover",
      backgroundPosition: "center",
      height: "90vh",
    }}
  >
    <div className="container py-5">
      <div className="row justify-content-center text-center">

       <div className="col-md-6">
        <h1 class="display-4 fw-bold">💧Clean Water For Healthy Life</h1>


 <p className="mb-4 text-white fw-bold">
 Advanced Water Filters for Pure and Safe Drinking Water.
</p>


          <Link to="/products" className="btn btn-warning px-4 py-2 fw-bold">
            Explore 
          </Link>
        </div>

      </div>
    </div>
  </section>
</div>


<section class="py-5">

<div class="container">

<h2 class="section-title">Our Water Filter Services</h2>

<div class="row g-4">


<div class="col-lg-3 col-md-6 fade-in">

<div class="card service-card">

<img src={image2} class="card-img-top"/>

<div class="card-body text-center">

<h5>Filter Installation</h5>

<p>Professional installation service for all types of water purifiers and filters.</p>

<button class="btn btn-service">Read More</button>

</div>

</div>

</div>



<div class="col-lg-3 col-md-6 fade-in">

<div class="card service-card">

<img src={image3} class="card-img-top"/>

<div class="card-body text-center">

<h5>Water Testing</h5>

<p>We test water quality to recommend the best purification system.</p>

<button class="btn btn-service">Read More</button>

</div>

</div>

</div>



<div class="col-lg-3 col-md-6 fade-in">

<div class="card service-card">

<img src={image4} class="card-img-top"/>

<div class="card-body text-center">

<h5>Filter Maintenance</h5>

<p>Regular maintenance to ensure your purifier works efficiently.</p>

<button class="btn btn-service">Read More</button>

</div>

</div>

</div>



<div class="col-lg-3 col-md-6 fade-in">

<div class="card service-card">

<img src={service} class="card-img-top"/>

<div class="card-body text-center">

<h5>Annual Service</h5>

<p>Affordable yearly service plans to keep your water filter in top condition.</p>

<button class="btn btn-service">Read More</button>

</div>

</div>

</div>

</div>

</div>

</section>
<section class="benefit-section py-5" style={{ background: "#d0df87" }}>

<div class="container">

<h2 class="text-center mb-5 section-title">Benefits of Clean Water</h2>

<div class="row text-center g-4">

<div class="col-md-4">
<div class="benefit-card">
<i class="bi bi-heart-pulse"></i>
<h5>Better Health</h5>
<p>Clean water helps maintain good health and immunity.</p>
</div>
</div>

<div class="col-md-4">
<div class="benefit-card">
<i class="bi bi-cup-straw"></i>
<h5>Fresh Taste</h5>
<p>Purified water improves the taste of drinking water.</p>
</div>
</div>

<div class="col-md-4">
<div class="benefit-card">
<i class="bi bi-emoji-smile"></i>
<h5>Healthy Lifestyle</h5>
<p>Drinking clean water keeps your body hydrated.</p>
</div>
</div>

</div>

</div>

</section>

<section class="highlight-section py-5">

<div class="container">

<h2 class="text-center mb-5 section-title">Quick Product Highlights</h2>

<div class="row text-center g-4">

<div class="col-md-3">
<div class="highlight-card" style={{ background: "#f0a2e3" }}>
<i class="bi bi-lightning-charge"></i>
<h6>Energy Efficient</h6>
</div>
</div>

<div class="col-md-3">
<div class="highlight-card" style={{ background: "#f0a2e3" }}>
<i class="bi bi-shield-check"></i>
<h6>Safe Technology</h6>
</div>
</div>

<div class="col-md-3">
<div class="highlight-card" style={{ background: "#f0a2e3" }}>
<i class="bi bi-award"></i>
<h6>Premium Quality</h6>
</div>
</div>

<div class="col-md-3">
<div class="highlight-card" style={{ background: "#f0a2e3" }}>
<i class="bi bi-tools"></i>
<h6>Easy Maintenance</h6>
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