import React from "react";
import './footer-style.css';

import Logoimg from '/imgs/unilink-logo-dark-golden-1.png';



export default function Footer(){

    return(
        <>
            
            <footer className="foot-btm footer-wrapper mt-5 text-white">
                <div className="container py-5">
                    <div className="row">

                        <div className="col-lg-3 col-sm-12 col-xs-12">
                            <div className="ftbtm-1 foot_box_inner">
                                <img src={Logoimg} alt="" className="ftlogo-img"/>
                                <h4 className="ft-title"> Your Global Education Partner</h4>
                                <p> Your trusted partner for study abroad admissions, scholarships, visas, and global career opportunities across top destinations.
                                </p>
                                   
                                {/* <a href="#" className="btn btn-primary rounded-5 mt-3 btn-ftr btn-sm"> Read More</a> */}
                            </div>    
                        </div>


                        <div className="col-lg-9 col-sm-12 col-xs-12">
                            <div className="ftinfo-outer">
                                <div className="row">
                                    <div className="col-lg-8 col-sm-12 col-xs-12">
                                        <div className="ftinfo-btm-left foot_box_inner">
                                            <h4> Contact Us </h4>
                                            <ul className="list-unstyled list-inline ftinfo-list">
                                                <li className="list-inline-item">
                                                    <i className="fas fa-phone-alt"></i> +91 78378 16374
                                                </li>
                                                <li className="list-inline-item"> 
                                                    <i className="fas fa-envelope"></i> info@unilink.com
                                                </li>

                                            </ul>
                                        </div>
                                    </div>
                                    <div className="col-lg-4 col-sm-12 col-xs-12">
                                        <div className="ftinfo-btm-right foot_box_inner text-end">
                                            <h5> Follow Us </h5>
                                            <ul class="list-unstyled ft-social-icons list-inline">
                                                <li className="list-inline-item"><a href="#"><i class="fab fa-facebook-f"></i></a></li>
                                                <li className="list-inline-item"><a href="#"><i class="fab fa-twitter"></i></a></li>
                                                <li className="list-inline-item"><a href="#"><i class="fab fa-instagram"></i></a></li>
                                                <li className="list-inline-item"><a href="#"><i class="fab fa-linkedin-in"></i></a></li>
                                                <li className="list-inline-item"><a href="#"><i class="fab fa-youtube"></i></a></li>
                                            </ul> 
                                        </div>
                                    </div>
                                </div>
                            </div>
                            

                            <div className="row">
                                <div className="col-lg-4 col-sm-12 col-xs-12">
                                    <div className="ftbtm-2 foot_box_inner">
                                        <h5> Joining Program </h5>
                                        <ul className="ftlinks list-unstyled">
                                            <li><a href="#"><i className="fas fa-angle-right"></i> Home</a></li>
                                            <li><a href="#"><i className="fas fa-angle-right"></i> Students</a></li>
                                            <li><a href="#"><i className="fas fa-angle-right"></i> Recruitment Partners</a></li>
                                            <li><a href="#"><i className="fas fa-angle-right"></i> Institutions</a></li>
                                            <li><a href="#"><i className="fas fa-angle-right"></i> About Us</a></li>
                                        </ul>   
                                    </div>
                                </div>
                                <div className="col-lg-4 col-sm-12 col-xs-12">
                                    <div className="ftbtm-3 foot_box_inner">
                                        <h5> Destinations</h5>
                                        <ul class="ftlinks list-unstyled">
                                            <li><a href="#"><i className="fas fa-angle-right"></i> Australia </a></li>
                                            <li><a href="#"><i className="fas fa-angle-right"></i> Canada    </a></li>
                                            <li><a href="#"><i className="fas fa-angle-right"></i> Germany    </a></li>
                                            <li><a href="#"><i className="fas fa-angle-right"></i> Ireland    </a></li>
                                            <li><a href="#"><i className="fas fa-angle-right"></i> United Kingdom </a></li>
                                            <li><a href="#"><i className="fas fa-angle-right"></i> United States  </a></li>
                                        </ul>   
                                    </div>
                                </div>
                                <div className="col-lg-4 col-sm-12 col-xs-12">
                                    <div className="ftbtm-3 foot_box_inner">
                                        <h5> Explore & Resources</h5>
                                        <ul className="ftlinks list-unstyled">
                                            <li><a href="#"> <i className="fas fa-angle-right"></i> Find Programs & Institutions    </a></li>
                                            <li><a href="#"> <i className="fas fa-angle-right"></i> 360 Solutions    </a></li>
                                            <li><a href="#"> <i className="fas fa-angle-right"></i> Our Story </a></li>
                                            <li><a href="#"> <i className="fas fa-angle-right"></i> Careers </a></li>
                                            <li><a href="#"> <i className="fas fa-angle-right"></i> Press and Media </a></li>
                                            <li><a href="#"> <i className="fas fa-angle-right"></i> Contact    </a></li>
                                        </ul>   
                                    </div>
                                </div>
                            </div>
                        </div>

                        
                    
                    </div>
                </div>
            </footer>
            <section className="ft-cpyrt footer-copywrt">
                <div className="container py-1">
                    <div className="row">
                        <div className="col-md-6 text-start">
                            <ul className="list-unstyled list-inline cpywrt-list">
                                <li className="list-inline-item"> &copy; Copyright All Rights Reserved. Designed by Social Simba</li>
                            </ul>
                        </div>
                        <div className="col-md-6">
                            <ul className="list-unstyled list-inline prvcy-list text-end">
                                <li className="list-inline-item"> <a href="#"> Terms & Conditions</a> </li>
                                <li className="list-inline-item"> <a href="#"> Privacy Policy</a> </li>
                                <li className="list-inline-item"> <a href="#"> Sitemap</a> </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>


        </>
    );
}
