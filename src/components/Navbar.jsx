import React from "react";

import './navbar-section.css';

import logo_img from '/imgs/unilink-logo-dark-golden-2.png';

export default function NavbarSection(){

    return(
        <>
        <nav className="navbar navbar-expand-lg fixed-top" style={{ backdropFilter: 'blur(14px)', zIndex: 10 }}>
            <div className="container py-2">
            <a className="navbar-brand fw-bold fs-3 text-start" href="#"> <img src={logo_img} alt="logo" className='img-fluid logo-img' /></a>
            <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navMenu">
                <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse" id="navMenu">
                <ul className="navbar-nav ms-auto gap-lg-4">
                <li className="nav-item"><a className="nav-link" href="#">Home</a></li>
                <li className="nav-item"><a className="nav-link" href="#">Destinations</a></li>
                <li className="nav-item"><a className="nav-link" href="#">Services</a></li>
                </ul>
                <button className="btn btn-outline-primary rounded-pill ms-lg-3">Register as a Student </button>
                <button className="btn btn-primary rounded-pill ms-lg-3">Login </button>
            </div>
            </div>
        </nav>
        </>
    );
}
