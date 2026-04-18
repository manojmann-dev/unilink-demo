import React from "react";

import * as Icon from 'react-bootstrap-icons';
import "./about-block.css";
import abutImg from "./../../public/imgs/hm-abut-img-01.png";


export default function AboutSection(){

    return(
        <>
            <section className="abut-wrapper">
                <div className="container rounded-5 bg-white shadow-sm p-4 p-lg-5">
                    <div className="row">
                        <div className="col-lg-6">
                            <div className="abut-left abut-inner">
                                
                                <p className="mb-3 default-badge text-uppercase sm-text">International Students</p>
                                <h3 class="abut-title display-6 fw-bold"> Find Your Perfect Study Program</h3>
                                <p className="abut-desc">
                                    We've spent a decade perfecting a faster, easier, quality-first international study application process. Now, the world is yours to explore in just a few clicks.
                                </p>

                                <ul class="list-unstyled listabut-outer">
                                    <li>
                                        <p className="abt-feat-icon"> <Icon.Book className="abut-list-icon"/></p>
                                        <p> Easily apply to multiple programs </p>
                                    </li>
                                    <li>
                                        <p className="abt-feat-icon"> <Icon.UiChecks className="abut-list-icon"/> </p>  
                                        <p> Find your perfect program from 150,000+ options in five top destinations </p>
                                    </li>
                                    <li> 
                                        <p className="abt-feat-icon"> <Icon.FileBarGraph className="abut-list-icon"/> </p> 
                                        <p> Get a higher chance of success with quality checks and AI technology</p>
                                    </li>
                                </ul>

                                <a href="#" class="btn btn-primary btn-lg rounded-5"> Create a Student Account </a>
                            </div>
                        </div>
                        <div className="col-md-6">
                            <div className="abut-right">
                                <img src={abutImg} class="img-fluid" alt="Find Study Program"/>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}