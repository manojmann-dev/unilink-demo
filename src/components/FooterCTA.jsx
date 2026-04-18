import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './footer-cta-style.css';

import CTAImg from "./../../public/imgs/young-girl-hold-tablet-img.png";

export default function FooterHomeCTA() {
 
    return (
    <>

    {/* CTA Section */}
      <section className='hmcta-wrapper'>
        <div className='container'>
            <div className='row'>
                <div className='col-lg-12'>
                    <div className='hmcta-outer rounded-5' style={{backgroundColor: '#f4d15b', overflow: 'hidden'}}>
                        <div className='row align-items-center'>
                            <div className='col-lg-8 ctahm-inner'>
                                <div class="ctahm-content">
                                    <h5 className='ctahm-title fw-bold'> Choose from 150,000+ Study Programs </h5>
                                    <p className='ctahm-desc'> Pick your programs. Apply all at once. Built-in quality checks give you a ~95% chance of application success. </p>
                                    <a href='#' className='btn btn-dark rounded-5 ctahm-btn fw-bold'> Start Your Abroad Journey</a>
                                </div>
                            </div>

                            <div className='col-lg-4'>
                                <div className='ctahm-img ctaright_img'>
                                    <div class="ctahm-overlay"></div>
                                    <img src={CTAImg} alt='CTA Image' class="img-fluid imgHMcta"/>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </section>
    </>
  );
}
