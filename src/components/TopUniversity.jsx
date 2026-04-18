import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import  './top-university.css';

export default function topUniversity(){
    const countries = [
        { name: 'Canada', flagIcon: '/imgs/canada-icon.png' },
        { name: 'Australia', flagIcon: '/imgs/australia-icon.png' },
        { name: 'UK', flagIcon: '/imgs/united-kingdom-icon.png' },
        { name: 'USA', flagIcon: '/imgs/usa-icon.png' },
        { name: 'Germany', flagIcon: '/imgs/germany-icon.png' },
        { name: 'Ireland', flagIcon: '/imgs/ireland-icon.png' },
    ];

    return(

        <>
            <section className="container py-5">
                <div className='row'>
                    <div className='col-lg-8 col-md-8 col-sm-12 col-xs-12 mx-auto text-center'>
                        <p className="mb-3 text-uppercase default-badge">Top Study Destinations</p>
                        <h3 className="display-6 fw-bold mb-1"> Trusted by 1,500+ Universities, Colleges, and Schools Worldwide </h3>
                    </div>
                </div>
                
                <div className='row d-none'> 
                <div className="overflow-hidden rounded-5 bg-white shadow-sm p-4">
                    <motion.div
                    className="d-flex gap-4"
                    animate={{ x: [0, -500] }}
                    transition={{ repeat: Infinity, duration: 15, ease: 'linear' }}
                    style={{ width: 'max-content' }}
                    >
                    {[...countries, ...countries, ...countries].map((country, index) => (
                        <div key={index} className="d-flex flex-column align-items-center justify-content-center">
                        <div className="FBox-icon"><img src={country.flagIcon} alt="country-flag" className="country-flagicon"/> <span className="fw-semibold FBox-title mb-0">{country.name}</span> </div>
                        
                        </div>
                    ))}
                    </motion.div>
                </div>
                </div>
            </section>

            <section className="tab-count-wrapper">
                <div className='container'>
                    <div className='row'>
                        <div className='col-md-12 justify-content-center'>
                            
                            <ul className="nav nav-pills mb-5 rounded-5 bg-white shadow-sm p-3 justify-content-center navLinkTab-outer" id="pills-tab" role="tablist">
                                <li className="nav-item navTab-list" role="presentation">
                                    <button className="nav-link active navLinkTab" id="pills-canada-tab" data-bs-toggle="pill" data-bs-target="#pills-canada" type="button" role="tab" aria-controls="pills-canada" aria-selected="true">
                                    <div className="d-flex flex-column align-items-center justify-content-center">
                                        <div className="tab-box-icon">
                                        <img src="/imgs/canada-icon.png" className="country-flagicon" alt="country-flag" /> 
                                        <span className="fw-semibold tab-box-title mb-0"> Canada </span> 
                                        </div>
                                
                                    </div>
                                    </button>
                                </li>
                                <li className="nav-item navTab-list" role="presentation">
                                    <button className="nav-link navLinkTab" id="pills-australia-tab" data-bs-toggle="pill" data-bs-target="#pills-australia" type="button" role="tab" aria-controls="pills-australia" aria-selected="false">
                                    <div className="d-flex flex-column align-items-center justify-content-center">
                                        <div className="tab-box-icon">
                                        <img src="/imgs/australia-icon.png" className="country-flagicon" alt="country-flag" /> 
                                        <span className="fw-semibold tab-box-title mb-0"> Australia </span> 
                                        </div>
                                
                                    </div>
                                    </button>
                                </li>
                                <li className="nav-item navTab-list" role="presentation">
                                    <button className="nav-link navLinkTab" id="pills-uk-tab" data-bs-toggle="pill" data-bs-target="#pills-uk" type="button" role="tab" aria-controls="pills-uk" aria-selected="false">
                                    <div className="d-flex flex-column align-items-center justify-content-center">
                                        <div className="tab-box-icon">
                                        <img src="/imgs/united-kingdom-icon.png" className="country-flagicon" alt="country-flag" /> 
                                        <span className="fw-semibold tab-box-title mb-0"> UK </span> 
                                        </div>
                                    </div>
                                    </button>
                                </li>
                                <li className="nav-item navTab-list" role="presentation">
                                    <button className="nav-link navLinkTab" id="pills-usa-tab" data-bs-toggle="pill" data-bs-target="#pills-usa" type="button" role="tab" aria-controls="pills-usa" aria-selected="false">
                                    <div className="d-flex flex-column align-items-center justify-content-center">
                                        <div className="tab-box-icon">
                                        <img src="/imgs/usa-icon.png" className="country-flagicon" alt="country-flag" /> 
                                        <span className="fw-semibold tab-box-title mb-0"> USA </span> 
                                        </div>
                                    </div>
                                    </button>
                                </li>

                                <li className="nav-item navTab-list" role="presentation">
                                    <button className="nav-link navLinkTab" id="pills-germany-tab" data-bs-toggle="pill" data-bs-target="#pills-germany" type="button" role="tab" aria-controls="pills-germany" aria-selected="false">
                                    <div className="d-flex flex-column align-items-center justify-content-center">
                                        <div className="tab-box-icon">
                                        <img src="/imgs/germany-icon.png" className="country-flagicon" alt="country-flag" /> 
                                        <span className="fw-semibold tab-box-title mb-0"> Germany </span> 
                                        </div>
                                    </div>
                                    </button>
                                </li>
                                <li className="nav-item navTab-list" role="presentation">
                                    <button className="nav-link navLinkTab" id="pills-i  2yh6g5fv4/*j7breland-tab" data-bs-toggle="pill" data-bs-target="#pills-ireland" type="button" role="tab" aria-controls="pills-ireland" aria-selected="false">
                                    <div className="d-flex flex-column align-items-center justify-content-center">
                                        <div className="tab-box-icon">
                                        <img src="/imgs/ireland-icon.png" className="country-flagicon" alt="country-flag" /> 
                                        <span className="fw-semibold tab-box-title mb-0"> Ireland </span> 
                                        </div>
                                    </div>
                                    </button>
                                </li>
                            </ul>


                            <div className="tab-content" id="pills-tabContent">
                                <div className="tab-pane fade show active" id="pills-canada" role="tabpanel" aria-labelledby="pills-canada-tab" tabIndex={0}> 
                                    <div className='row'>
                                        <div className='col-lg-3 col-md-6 col-xs-12 mx-auto mt-5'>
                                            <div className="card">
                                                <img src="/imgs/uc-campus-img2.png" className="card-img-top" alt="card" />
                                                <div className="card-body">
                                                <div className='card-inner university-cardBox'>
                                                    
                                                    <div className="d-flex card-head-logo">
                                                    
                                                        <div className="flex-shrink-0 card-logoBox">
                                                        <img src="/imgs/westren-logo-img1.png" alt="College Logo" className="card-logo" />
                                                        </div>
                                                        
                                                        <div className="flex-grow-1 ms-2 align-items-center card-logo-content">
                                                        <h6 className="card-title">Westren University</h6>
                                                        <p className="card-text"> London, Ontario, CA </p>     
                                                        </div>

                                                    </div>

                                                    <div className='card-desc card-btm-content'>
                                                        <p className="card-text">
                                                        Since 1878, Western University has been a choice destination for minds seeking the best education at a research university 
                                                        in Canada. Students at Western University can choose from over 400…
                                                        </p>
                                                        <a href="#" className="btn btn-dark univ-btn mt-2 mb-2">View More</a>
                                                    </div>

                                                </div>
                                                </div>
                                            </div>
                                        </div>
                                        
                                        <div className='col-lg-3 col-md-6 col-xs-12 mx-auto mt-5'>
                                            <div className="card">
                                                <img src="/imgs/uc-campus-img1.png" className="card-img-top" alt="card" />
                                                <div className="card-body">
                                                <div className='card-inner university-cardBox'>
                                                    
                                                    <div className="d-flex card-head-logo">
                                                    
                                                        <div className="flex-shrink-0 card-logoBox">
                                                        <img src="/imgs/westren-logo-img1.png" alt="College Logo" className="card-logo" />
                                                        </div>
                                                        
                                                        <div className="flex-grow-1 ms-2 align-items-center card-logo-content">
                                                        <h6 className="card-title">Laurentian University</h6>
                                                        <p className="card-text"> Sudbury, Ontario, CA</p>     
                                                        </div>

                                                    </div>

                                                    <div className='card-desc card-btm-content'>
                                                        <p className="card-text">
                                                        Since 1878, Western University has been a choice destination for minds seeking the best education at a research university 
                                                        in Canada. Students at Western University can choose from over 400…
                                                        </p>
                                                        <a href="#" className="btn btn-dark univ-btn mt-2 mb-2">View More</a>
                                                    </div>

                                                </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div className='col-lg-3 col-md-6 col-xs-12 mx-auto mt-5'>
                                            <div className="card">
                                                <img src="/imgs/uc-campus-img3.png" className="card-img-top" alt="card" />
                                                <div className="card-body">
                                                <div className='card-inner university-cardBox'>
                                                    
                                                    <div className="d-flex card-head-logo">
                                                    
                                                        <div className="flex-shrink-0 card-logoBox">
                                                        <img src="/imgs/westren-logo-img1.png" alt="College Logo" className="card-logo" />
                                                        </div>
                                                        
                                                        <div className="flex-grow-1 ms-2 align-items-center card-logo-content">
                                                        <h6 className="card-title">Lakehead University  </h6>
                                                        <p className="card-text"> Thunder Bay, Ontario, CA</p>     
                                                        </div>

                                                    </div>

                                                    <div className='card-desc card-btm-content'>
                                                        <p className="card-text">
                                                        Since 1878, Western University has been a choice destination for minds seeking the best education at a research university 
                                                        in Canada. Students at Western University can choose from over 400…
                                                        </p>
                                                        <a href="#" className="btn btn-dark univ-btn mt-2 mb-2">View More</a>
                                                    </div>

                                                </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div className='col-lg-3 col-md-6 col-xs-12 mx-auto mt-5'>
                                            <div className="card">
                                                <img src="/imgs/uc-campus-img4.png" className="card-img-top" alt="card" />
                                                <div className="card-body">
                                                <div className='card-inner university-cardBox'>
                                                    
                                                    <div className="d-flex card-head-logo">
                                                    
                                                        <div className="flex-shrink-0 card-logoBox">
                                                        <img src="/imgs/westren-logo-img1.png" alt="College Logo" className="card-logo" />
                                                        </div>
                                                        
                                                        <div className="flex-grow-1 ms-2 align-items-center card-logo-content">
                                                        <h6 className="card-title">Westren University</h6>
                                                        <p className="card-text"> London, Ontario, CA </p>     
                                                        </div>

                                                    </div>

                                                    <div className='card-desc card-btm-content'>
                                                        <p className="card-text">
                                                        Since 1878, Western University has been a choice destination for minds seeking the best education at a research university 
                                                        in Canada. Students at Western University can choose from over 400…
                                                        </p>
                                                        <a href="#" className="btn btn-dark univ-btn mt-2 mb-2">View More</a>
                                                    </div>

                                                </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className='row'>
                                        <div className='col-12 mx-auto mt-5 text-center'>
                                            <button className="btn btn-primary btn-vm rounded-5 btn-lg"> Explore More Canadian Institutions</button>
                                        </div>
                                    </div>
                                </div>
                                <div className="tab-pane fade" id="pills-australia" role="tabpanel" aria-labelledby="pills-australia-tab" tabIndex={0}>

                                    <div className='row'>
                                        <div className='col-lg-3 col-md-6 col-xs-12 mx-auto mt-5'>
                                            <div className="card">
                                                <img src="/imgs/uc-campus-img1.png" className="card-img-top" alt="card" />
                                                <div className="card-body">
                                                <div className='card-inner university-cardBox'>
                                                    
                                                    <div className="d-flex card-head-logo">
                                                    
                                                        <div className="flex-shrink-0 card-logoBox">
                                                        <img src="/imgs/westren-logo-img1.png" alt="College Logo" className="card-logo" />
                                                        </div>
                                                        
                                                        <div className="flex-grow-1 ms-2 align-items-center card-logo-content">
                                                        <h6 className="card-title">Westren University</h6>
                                                        <p className="card-text"> London, Ontario, CA </p>     
                                                        </div>

                                                    </div>

                                                    <div className='card-desc card-btm-content'>
                                                        <p className="card-text">
                                                        Since 1878, Western University has been a choice destination for minds seeking the best education at a research university 
                                                        in Canada. Students at Western University can choose from over 400…
                                                        </p>
                                                        <a href="#" className="btn btn-dark univ-btn mt-2 mb-2">View More</a>
                                                    </div>

                                                </div>
                                                </div>
                                            </div>
                                        </div>
                                        
                                        <div className='col-lg-3 col-md-6 col-xs-12 mx-auto mt-5'>
                                            <div className="card">
                                                <img src="/imgs/uc-campus-img1.png" className="card-img-top" alt="card" />
                                                <div className="card-body">
                                                <div className='card-inner university-cardBox'>
                                                    
                                                    <div className="d-flex card-head-logo">
                                                    
                                                        <div className="flex-shrink-0 card-logoBox">
                                                        <img src="/imgs/westren-logo-img1.png" alt="College Logo" className="card-logo" />
                                                        </div>
                                                        
                                                        <div className="flex-grow-1 ms-2 align-items-center card-logo-content">
                                                        <h6 className="card-title">Laurentian University</h6>
                                                        <p className="card-text"> Sudbury, Ontario, CA</p>     
                                                        </div>

                                                    </div>

                                                    <div className='card-desc card-btm-content'>
                                                        <p className="card-text">
                                                        Since 1878, Western University has been a choice destination for minds seeking the best education at a research university 
                                                        in Canada. Students at Western University can choose from over 400…
                                                        </p>
                                                        <a href="#" className="btn btn-dark univ-btn mt-2 mb-2">View More</a>
                                                    </div>

                                                </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div className='col-lg-3 col-md-6 col-xs-12 mx-auto mt-5'>
                                            <div className="card">
                                                <img src="/imgs/uc-campus-img1.png" className="card-img-top" alt="card" />
                                                <div className="card-body">
                                                <div className='card-inner university-cardBox'>
                                                    
                                                    <div className="d-flex card-head-logo">
                                                    
                                                        <div className="flex-shrink-0 card-logoBox">
                                                        <img src="/imgs/westren-logo-img1.png" alt="College Logo" className="card-logo" />
                                                        </div>
                                                        
                                                        <div className="flex-grow-1 ms-2 align-items-center card-logo-content">
                                                        <h6 className="card-title">Lakehead University  </h6>
                                                        <p className="card-text"> Thunder Bay, Ontario, CA</p>     
                                                        </div>

                                                    </div>

                                                    <div className='card-desc card-btm-content'>
                                                        <p className="card-text">
                                                        Since 1878, Western University has been a choice destination for minds seeking the best education at a research university 
                                                        in Canada. Students at Western University can choose from over 400…
                                                        </p>
                                                        <a href="#" className="btn btn-dark univ-btn mt-2 mb-2">View More</a>
                                                    </div>

                                                </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div className='col-lg-3 col-md-6 col-xs-12 mx-auto mt-5'>
                                            <div className="card">
                                                <img src="/imgs/uc-campus-img1.png" className="card-img-top" alt="card" />
                                                <div className="card-body">
                                                <div className='card-inner university-cardBox'>
                                                    
                                                    <div className="d-flex card-head-logo">
                                                    
                                                        <div className="flex-shrink-0 card-logoBox">
                                                        <img src="/imgs/westren-logo-img1.png" alt="College Logo" className="card-logo" />
                                                        </div>
                                                        
                                                        <div className="flex-grow-1 ms-2 align-items-center card-logo-content">
                                                        <h6 className="card-title">Westren University</h6>
                                                        <p className="card-text"> London, Ontario, CA </p>     
                                                        </div>

                                                    </div>

                                                    <div className='card-desc card-btm-content'>
                                                        <p className="card-text">
                                                        Since 1878, Western University has been a choice destination for minds seeking the best education at a research university 
                                                        in Canada. Students at Western University can choose from over 400…
                                                        </p>
                                                        <a href="#" className="btn btn-dark univ-btn mt-2 mb-2">View More</a>
                                                    </div>

                                                </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className='row'>
                                        <div className='col-12 mx-auto mt-5 text-center'>
                                            <button className="btn btn-primary btn-vm rounded-5 btn-lg"> Explore More Australia Institutions</button>
                                        </div>
                                    </div>

                                </div>
                                <div className="tab-pane fade" id="pills-uk" role="tabpanel" aria-labelledby="pills-uk-tab" tabIndex={0}>

                                    <div className='row'>
                                        <div className='col-lg-3 col-md-6 col-xs-12 mx-auto mt-5'>
                                            <div className="card">
                                                <img src="/imgs/uc-campus-img1.png" className="card-img-top" alt="card" />
                                                <div className="card-body">
                                                <div className='card-inner university-cardBox'>
                                                    
                                                    <div className="d-flex card-head-logo">
                                                    
                                                        <div className="flex-shrink-0 card-logoBox">
                                                        <img src="/imgs/westren-logo-img1.png" alt="College Logo" className="card-logo" />
                                                        </div>
                                                        
                                                        <div className="flex-grow-1 ms-2 align-items-center card-logo-content">
                                                        <h6 className="card-title">Westren University</h6>
                                                        <p className="card-text"> London, Ontario, CA </p>     
                                                        </div>

                                                    </div>

                                                    <div className='card-desc card-btm-content'>
                                                        <p className="card-text">
                                                        Since 1878, Western University has been a choice destination for minds seeking the best education at a research university 
                                                        in Canada. Students at Western University can choose from over 400…
                                                        </p>
                                                        <a href="#" className="btn btn-dark univ-btn mt-2 mb-2">View More</a>
                                                    </div>

                                                </div>
                                                </div>
                                            </div>
                                        </div>
                                        
                                        <div className='col-lg-3 col-md-6 col-xs-12 mx-auto mt-5'>
                                            <div className="card">
                                                <img src="/imgs/uc-campus-img1.png" className="card-img-top" alt="card" />
                                                <div className="card-body">
                                                <div className='card-inner university-cardBox'>
                                                    
                                                    <div className="d-flex card-head-logo">
                                                    
                                                        <div className="flex-shrink-0 card-logoBox">
                                                        <img src="/imgs/westren-logo-img1.png" alt="College Logo" className="card-logo" />
                                                        </div>
                                                        
                                                        <div className="flex-grow-1 ms-2 align-items-center card-logo-content">
                                                        <h6 className="card-title">Laurentian University</h6>
                                                        <p className="card-text"> Sudbury, Ontario, CA</p>     
                                                        </div>

                                                    </div>

                                                    <div className='card-desc card-btm-content'>
                                                        <p className="card-text">
                                                        Since 1878, Western University has been a choice destination for minds seeking the best education at a research university 
                                                        in Canada. Students at Western University can choose from over 400…
                                                        </p>
                                                        <a href="#" className="btn btn-dark univ-btn mt-2 mb-2">View More</a>
                                                    </div>

                                                </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div className='col-lg-3 col-md-6 col-xs-12 mx-auto mt-5'>
                                            <div className="card">
                                                <img src="/imgs/uc-campus-img1.png" className="card-img-top" alt="card" />
                                                <div className="card-body">
                                                <div className='card-inner university-cardBox'>
                                                    
                                                    <div className="d-flex card-head-logo">
                                                    
                                                        <div className="flex-shrink-0 card-logoBox">
                                                        <img src="/imgs/westren-logo-img1.png" alt="College Logo" className="card-logo" />
                                                        </div>
                                                        
                                                        <div className="flex-grow-1 ms-2 align-items-center card-logo-content">
                                                        <h6 className="card-title">Lakehead University  </h6>
                                                        <p className="card-text"> Thunder Bay, Ontario, CA</p>     
                                                        </div>

                                                    </div>

                                                    <div className='card-desc card-btm-content'>
                                                        <p className="card-text">
                                                        Since 1878, Western University has been a choice destination for minds seeking the best education at a research university 
                                                        in Canada. Students at Western University can choose from over 400…
                                                        </p>
                                                        <a href="#" className="btn btn-dark univ-btn mt-2 mb-2">View More</a>
                                                    </div>

                                                </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div className='col-lg-3 col-md-6 col-xs-12 mx-auto mt-5'>
                                            <div className="card">
                                                <img src="/imgs/uc-campus-img1.png" className="card-img-top" alt="card" />
                                                <div className="card-body">
                                                <div className='card-inner university-cardBox'>
                                                    
                                                    <div className="d-flex card-head-logo">
                                                    
                                                        <div className="flex-shrink-0 card-logoBox">
                                                        <img src="/imgs/westren-logo-img1.png" alt="College Logo" className="card-logo" />
                                                        </div>
                                                        
                                                        <div className="flex-grow-1 ms-2 align-items-center card-logo-content">
                                                        <h6 className="card-title">Westren University</h6>
                                                        <p className="card-text"> London, Ontario, CA </p>     
                                                        </div>

                                                    </div>

                                                    <div className='card-desc card-btm-content'>
                                                        <p className="card-text">
                                                        Since 1878, Western University has been a choice destination for minds seeking the best education at a research university 
                                                        in Canada. Students at Western University can choose from over 400…
                                                        </p>
                                                        <a href="#" className="btn btn-dark univ-btn mt-2 mb-2">View More</a>
                                                    </div>

                                                </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className='row'>
                                        <div className='col-12 mx-auto mt-5 text-center'>
                                            <button className="btn btn-primary btn-vm rounded-5 btn-lg"> Explore More UK Institutions</button>
                                        </div>
                                    </div>

                                </div>
                                <div className="tab-pane fade" id="pills-usa" role="tabpanel" aria-labelledby="pills-usa-tab" tabIndex={0}>

                                    <div className='row'>
                                        <div className='col-lg-3 col-md-6 col-xs-12 mx-auto mt-5'>
                                            <div className="card">
                                                <img src="/imgs/uc-campus-img1.png" className="card-img-top" alt="card" />
                                                <div className="card-body">
                                                <div className='card-inner university-cardBox'>
                                                    
                                                    <div className="d-flex card-head-logo">
                                                    
                                                        <div className="flex-shrink-0 card-logoBox">
                                                        <img src="/imgs/westren-logo-img1.png" alt="College Logo" className="card-logo" />
                                                        </div>
                                                        
                                                        <div className="flex-grow-1 ms-2 align-items-center card-logo-content">
                                                        <h6 className="card-title">Westren University</h6>
                                                        <p className="card-text"> London, Ontario, CA </p>     
                                                        </div>

                                                    </div>

                                                    <div className='card-desc card-btm-content'>
                                                        <p className="card-text">
                                                        Since 1878, Western University has been a choice destination for minds seeking the best education at a research university 
                                                        in Canada. Students at Western University can choose from over 400…
                                                        </p>
                                                        <a href="#" className="btn btn-dark univ-btn mt-2 mb-2">View More</a>
                                                    </div>

                                                </div>
                                                </div>
                                            </div>
                                        </div>
                                        
                                        <div className='col-lg-3 col-md-6 col-xs-12 mx-auto mt-5'>
                                            <div className="card">
                                                <img src="/imgs/uc-campus-img1.png" className="card-img-top" alt="card" />
                                                <div className="card-body">
                                                <div className='card-inner university-cardBox'>
                                                    
                                                    <div className="d-flex card-head-logo">
                                                    
                                                        <div className="flex-shrink-0 card-logoBox">
                                                        <img src="/imgs/westren-logo-img1.png" alt="College Logo" className="card-logo" />
                                                        </div>
                                                        
                                                        <div className="flex-grow-1 ms-2 align-items-center card-logo-content">
                                                        <h6 className="card-title">Laurentian University</h6>
                                                        <p className="card-text"> Sudbury, Ontario, CA</p>     
                                                        </div>

                                                    </div>

                                                    <div className='card-desc card-btm-content'>
                                                        <p className="card-text">
                                                        Since 1878, Western University has been a choice destination for minds seeking the best education at a research university 
                                                        in Canada. Students at Western University can choose from over 400…
                                                        </p>
                                                        <a href="#" className="btn btn-dark univ-btn mt-2 mb-2">View More</a>
                                                    </div>

                                                </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div className='col-lg-3 col-md-6 col-xs-12 mx-auto mt-5'>
                                            <div className="card">
                                                <img src="/imgs/uc-campus-img1.png" className="card-img-top" alt="card" />
                                                <div className="card-body">
                                                <div className='card-inner university-cardBox'>
                                                    
                                                    <div className="d-flex card-head-logo">
                                                    
                                                        <div className="flex-shrink-0 card-logoBox">
                                                        <img src="/imgs/westren-logo-img1.png" alt="College Logo" className="card-logo" />
                                                        </div>
                                                        
                                                        <div className="flex-grow-1 ms-2 align-items-center card-logo-content">
                                                        <h6 className="card-title">Lakehead University  </h6>
                                                        <p className="card-text"> Thunder Bay, Ontario, CA</p>     
                                                        </div>

                                                    </div>

                                                    <div className='card-desc card-btm-content'>
                                                        <p className="card-text">
                                                        Since 1878, Western University has been a choice destination for minds seeking the best education at a research university 
                                                        in Canada. Students at Western University can choose from over 400…
                                                        </p>
                                                        <a href="#" className="btn btn-dark univ-btn mt-2 mb-2">View More</a>
                                                    </div>

                                                </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div className='col-lg-3 col-md-6 col-xs-12 mx-auto mt-5'>
                                            <div className="card">
                                                <img src="/imgs/uc-campus-img1.png" className="card-img-top" alt="card" />
                                                <div className="card-body">
                                                <div className='card-inner university-cardBox'>
                                                    
                                                    <div className="d-flex card-head-logo">
                                                    
                                                        <div className="flex-shrink-0 card-logoBox">
                                                        <img src="/imgs/westren-logo-img1.png" alt="College Logo" className="card-logo" />
                                                        </div>
                                                        
                                                        <div className="flex-grow-1 ms-2 align-items-center card-logo-content">
                                                        <h6 className="card-title">Westren University</h6>
                                                        <p className="card-text"> London, Ontario, CA </p>     
                                                        </div>

                                                    </div>

                                                    <div className='card-desc card-btm-content'>
                                                        <p className="card-text">
                                                        Since 1878, Western University has been a choice destination for minds seeking the best education at a research university 
                                                        in Canada. Students at Western University can choose from over 400…
                                                        </p>
                                                        <a href="#" className="btn btn-dark univ-btn mt-2 mb-2">View More</a>
                                                    </div>

                                                </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className='row'>
                                        <div className='col-12 mx-auto mt-5 text-center'>
                                            <button className="btn btn-primary btn-vm rounded-5 btn-lg"> Explore More USA Institutions</button>
                                        </div>
                                    </div>

                                </div>
                                <div className="tab-pane fade" id="pills-germany" role="tabpanel" aria-labelledby="pills-germany-tab" tabIndex={0}>

                                    <div className='row'>
                                        <div className='col-lg-3 col-md-6 col-xs-12 mx-auto mt-5'>
                                            <div className="card">
                                                <img src="/imgs/uc-campus-img1.png" className="card-img-top" alt="card" />
                                                <div className="card-body">
                                                <div className='card-inner university-cardBox'>
                                                    
                                                    <div className="d-flex card-head-logo">
                                                    
                                                        <div className="flex-shrink-0 card-logoBox">
                                                        <img src="/imgs/westren-logo-img1.png" alt="College Logo" className="card-logo" />
                                                        </div>
                                                        
                                                        <div className="flex-grow-1 ms-2 align-items-center card-logo-content">
                                                        <h6 className="card-title">Westren University</h6>
                                                        <p className="card-text"> London, Ontario, CA </p>     
                                                        </div>

                                                    </div>

                                                    <div className='card-desc card-btm-content'>
                                                        <p className="card-text">
                                                        Since 1878, Western University has been a choice destination for minds seeking the best education at a research university 
                                                        in Canada. Students at Western University can choose from over 400…
                                                        </p>
                                                        <a href="#" className="btn btn-dark univ-btn mt-2 mb-2">View More</a>
                                                    </div>

                                                </div>
                                                </div>
                                            </div>
                                        </div>
                                        
                                        <div className='col-lg-3 col-md-6 col-xs-12 mx-auto mt-5'>
                                            <div className="card">
                                                <img src="/imgs/uc-campus-img1.png" className="card-img-top" alt="card" />
                                                <div className="card-body">
                                                <div className='card-inner university-cardBox'>
                                                    
                                                    <div className="d-flex card-head-logo">
                                                    
                                                        <div className="flex-shrink-0 card-logoBox">
                                                        <img src="/imgs/westren-logo-img1.png" alt="College Logo" className="card-logo" />
                                                        </div>
                                                        
                                                        <div className="flex-grow-1 ms-2 align-items-center card-logo-content">
                                                        <h6 className="card-title">Laurentian University</h6>
                                                        <p className="card-text"> Sudbury, Ontario, CA</p>     
                                                        </div>

                                                    </div>

                                                    <div className='card-desc card-btm-content'>
                                                        <p className="card-text">
                                                        Since 1878, Western University has been a choice destination for minds seeking the best education at a research university 
                                                        in Canada. Students at Western University can choose from over 400…
                                                        </p>
                                                        <a href="#" className="btn btn-dark univ-btn mt-2 mb-2">View More</a>
                                                    </div>

                                                </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div className='col-lg-3 col-md-6 col-xs-12 mx-auto mt-5'>
                                            <div className="card">
                                                <img src="/imgs/uc-campus-img1.png" className="card-img-top" alt="card" />
                                                <div className="card-body">
                                                <div className='card-inner university-cardBox'>
                                                    
                                                    <div className="d-flex card-head-logo">
                                                    
                                                        <div className="flex-shrink-0 card-logoBox">
                                                        <img src="/imgs/westren-logo-img1.png" alt="College Logo" className="card-logo" />
                                                        </div>
                                                        
                                                        <div className="flex-grow-1 ms-2 align-items-center card-logo-content">
                                                        <h6 className="card-title">Lakehead University  </h6>
                                                        <p className="card-text"> Thunder Bay, Ontario, CA</p>     
                                                        </div>

                                                    </div>

                                                    <div className='card-desc card-btm-content'>
                                                        <p className="card-text">
                                                        Since 1878, Western University has been a choice destination for minds seeking the best education at a research university 
                                                        in Canada. Students at Western University can choose from over 400…
                                                        </p>
                                                        <a href="#" className="btn btn-dark univ-btn mt-2 mb-2">View More</a>
                                                    </div>

                                                </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div className='col-lg-3 col-md-6 col-xs-12 mx-auto mt-5'>
                                            <div className="card">
                                                <img src="/imgs/uc-campus-img1.png" className="card-img-top" alt="card" />
                                                <div className="card-body">
                                                <div className='card-inner university-cardBox'>
                                                    
                                                    <div className="d-flex card-head-logo">
                                                    
                                                        <div className="flex-shrink-0 card-logoBox">
                                                        <img src="/imgs/westren-logo-img1.png" alt="College Logo" className="card-logo" />
                                                        </div>
                                                        
                                                        <div className="flex-grow-1 ms-2 align-items-center card-logo-content">
                                                        <h6 className="card-title">Westren University</h6>
                                                        <p className="card-text"> London, Ontario, CA </p>     
                                                        </div>

                                                    </div>

                                                    <div className='card-desc card-btm-content'>
                                                        <p className="card-text">
                                                        Since 1878, Western University has been a choice destination for minds seeking the best education at a research university 
                                                        in Canada. Students at Western University can choose from over 400…
                                                        </p>
                                                        <a href="#" className="btn btn-dark univ-btn mt-2 mb-2">View More</a>
                                                    </div>

                                                </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className='row'>
                                        <div className='col-12 mx-auto mt-5 text-center'>
                                            <button className="btn btn-primary btn-vm rounded-5 btn-lg"> Explore More Germany Institutions</button>
                                        </div>
                                    </div>

                                </div>
                                <div className="tab-pane fade" id="pills-ireland" role="tabpanel" aria-labelledby="pills-ireland-tab" tabIndex={0}>

                                    <div className='row'>
                                        <div className='col-lg-3 col-md-6 col-xs-12 mx-auto mt-5'>
                                            <div className="card">
                                                <img src="/imgs/uc-campus-img1.png" className="card-img-top" alt="card" />
                                                <div className="card-body">
                                                <div className='card-inner university-cardBox'>
                                                    
                                                    <div className="d-flex card-head-logo">
                                                    
                                                        <div className="flex-shrink-0 card-logoBox">
                                                        <img src="/imgs/westren-logo-img1.png" alt="College Logo" className="card-logo" />
                                                        </div>
                                                        
                                                        <div className="flex-grow-1 ms-2 align-items-center card-logo-content">
                                                        <h6 className="card-title">Westren University</h6>
                                                        <p className="card-text"> London, Ontario, CA </p>     
                                                        </div>

                                                    </div>

                                                    <div className='card-desc card-btm-content'>
                                                        <p className="card-text">
                                                        Since 1878, Western University has been a choice destination for minds seeking the best education at a research university 
                                                        in Canada. Students at Western University can choose from over 400…
                                                        </p>
                                                        <a href="#" className="btn btn-dark univ-btn mt-2 mb-2">View More</a>
                                                    </div>

                                                </div>
                                                </div>
                                            </div>
                                        </div>
                                        
                                        <div className='col-lg-3 col-md-6 col-xs-12 mx-auto mt-5'>
                                            <div className="card">
                                                <img src="/imgs/uc-campus-img1.png" className="card-img-top" alt="card" />
                                                <div className="card-body">
                                                <div className='card-inner university-cardBox'>
                                                    
                                                    <div className="d-flex card-head-logo">
                                                    
                                                        <div className="flex-shrink-0 card-logoBox">
                                                        <img src="/imgs/westren-logo-img1.png" alt="College Logo" className="card-logo" />
                                                        </div>
                                                        
                                                        <div className="flex-grow-1 ms-2 align-items-center card-logo-content">
                                                        <h6 className="card-title">Laurentian University</h6>
                                                        <p className="card-text"> Sudbury, Ontario, CA</p>     
                                                        </div>

                                                    </div>

                                                    <div className='card-desc card-btm-content'>
                                                        <p className="card-text">
                                                        Since 1878, Western University has been a choice destination for minds seeking the best education at a research university 
                                                        in Canada. Students at Western University can choose from over 400…
                                                        </p>
                                                        <a href="#" className="btn btn-dark univ-btn mt-2 mb-2">View More</a>
                                                    </div>

                                                </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div className='col-lg-3 col-md-6 col-xs-12 mx-auto mt-5'>
                                            <div className="card">
                                                <img src="/imgs/uc-campus-img1.png" className="card-img-top" alt="card" />
                                                <div className="card-body">
                                                <div className='card-inner university-cardBox'>
                                                    
                                                    <div className="d-flex card-head-logo">
                                                    
                                                        <div className="flex-shrink-0 card-logoBox">
                                                        <img src="/imgs/westren-logo-img1.png" alt="College Logo" className="card-logo" />
                                                        </div>
                                                        
                                                        <div className="flex-grow-1 ms-2 align-items-center card-logo-content">
                                                        <h6 className="card-title">Lakehead University  </h6>
                                                        <p className="card-text"> Thunder Bay, Ontario, CA</p>     
                                                        </div>

                                                    </div>

                                                    <div className='card-desc card-btm-content'>
                                                        <p className="card-text">
                                                        Since 1878, Western University has been a choice destination for minds seeking the best education at a research university 
                                                        in Canada. Students at Western University can choose from over 400…
                                                        </p>
                                                        <a href="#" className="btn btn-dark univ-btn mt-2 mb-2">View More</a>
                                                    </div>

                                                </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div className='col-lg-3 col-md-6 col-xs-12 mx-auto mt-5'>
                                            <div className="card">
                                                <img src="/imgs/uc-campus-img1.png" className="card-img-top" alt="card" />
                                                <div className="card-body">
                                                <div className='card-inner university-cardBox'>
                                                    
                                                    <div className="d-flex card-head-logo">
                                                    
                                                        <div className="flex-shrink-0 card-logoBox">
                                                        <img src="/imgs/westren-logo-img1.png" alt="College Logo" className="card-logo" />
                                                        </div>
                                                        
                                                        <div className="flex-grow-1 ms-2 align-items-center card-logo-content">
                                                        <h6 className="card-title">Westren University</h6>
                                                        <p className="card-text"> London, Ontario, CA </p>     
                                                        </div>

                                                    </div>

                                                    <div className='card-desc card-btm-content'>
                                                        <p className="card-text">
                                                        Since 1878, Western University has been a choice destination for minds seeking the best education at a research university 
                                                        in Canada. Students at Western University can choose from over 400…
                                                        </p>
                                                        <a href="#" className="btn btn-dark univ-btn mt-2 mb-2">View More</a>
                                                    </div>

                                                </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div className='row'>
                                            <div className='col-12 mx-auto mt-5 text-center'>
                                                <button className="btn btn-primary btn-vm rounded-5 btn-lg"> Explore More Ireland Institutions <i className="fa fa-arrow-right fa-xs"></i></button>
                                            </div>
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
