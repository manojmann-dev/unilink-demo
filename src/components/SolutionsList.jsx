import React from "react";

import './solution-list-style.css';
import slImg from '/imgs/solution-list-img1.png';


export default function SolutionList() {

    return(
        <>
            <section className="sl-wrapper">
                <div className="container">
                    <div className="row">
                        <div className="col-md-8 mx-auto text-center">
                            <div className="sl-left-inner">
                                <span className="mb-3 default-badge text-uppercase"> 360 Solutions </span>
                                <h3 className="display-6 fw-bold"> Find Every Solution, From Applications to  Accommodations </h3>
                                <p> Access our full 360 Solutions, covering everything from application to arrival. 
                                    Get instant language test vouchers, explore financial services, and invest in 
                                    your future with flexible student loans. It's all here. 
                                </p>

                                <a href="#" className="btn btn-primary btn-lg rounded-5 btn-rgit mt-4 mb-2">
                                    Register As a Student
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="container py-5 bg-shadow">
                    <div className="row">
                        <div className="col-md-12">
                            <div className="sl-left-inner">
                                <img src={slImg} className="img-fluid" alt="Study Solution Image" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );

}