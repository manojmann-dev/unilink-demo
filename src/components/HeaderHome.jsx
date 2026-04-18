import React from "react";
import { style } from "framer-motion/client";


import './header-home-style.css';

//import header_left_img from '/imgs/header-right-img.png';
import headerImgTemp from '/imgs/header-banner-img-temp0001.png';

export default function HeaderHome(){
    return(
        <header className="headerWrapper">
            <div className='container theme-light-bg headerBox'>
                <div className="row align-items-center g-5 align-middle">
                    <div className="col-lg-6">
                        <h3 className="display-4 fw-bold">Build Your</h3>
                        <h3 className='display-4 fw-bold text-primary'> Global Career </h3>
                        <p className="lead text-secondary mt-3">Explore 1,500+ global universities and colleges. Submit your best possible application with a 95% success rate. Unlock your full potential with ApplyBoard!</p>
                        <button className="btn btn-primary btn-md rounded-pill mt-3 hm-hdBtn">Apply Now</button>
                    </div>
                    <div className="col-lg-6">
                        <div className="img-headr">
                        <div className="row">
                            <div className='col-12'>
                                <div className='header-img'>
                                    <img src={headerImgTemp} alt="img" className='img-fluid'/>
                                </div>

                            </div>
                        </div>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
}