import React from "react";
import './header-counter.css';

export default function HeaderCounter(){
    const headericon = [
    {title: "10K+", subtitle:"Students Helped", headicon: "/imgs/student-icon-512x512-wht.png", bgColor: ""},
    {title: "98%", subtitle:"Visa", headicon: "/imgs/passport-512x512-wht.png", bgColor: "#f93e6f"},
    {title: "500+", subtitle:"Universities", headicon: "/imgs/university-512x512-wht.png", bgColor: "#3fb59f"},
    {title: "15+", subtitle:"Countries", headicon: "/imgs/globe-512x512-wht.png", bgColor: "#ec8244"},
    {title: "1500+", subtitle:"Global Programs", headicon: "/imgs/globe-512x512-wht.png", bgColor: "#ba5feb"},
    ]
    return(
        <section className='container py-5'>
        <div className="row g-4">
          <div className="col-lg-12">
            
              <div className='counter-wrapper mt-5'>
                <div className='row align-items-center g-4'>
                    {headericon.map((item, i) => (
                    <div className="col" key={i}>
                      <div className="bg-white shadow-sm rounded-5 p-4 h-100">
                        <div className="text-start fw-bold"> 
                          <div className="item-icon mb-3" style={{backgroundColor: item.bgColor}}>
                            <img src={item.headicon} alt="img" className='item-icon-img'/> 
                          </div>
                          <h3 className='mb-0 fw-bold'> {item.title} </h3> 
                          <p className='mb-0'> {item.subtitle} </p>
                        </div>
                      </div>
                    </div>
                    ))}
                
                </div>
              </div>
          </div>
        </div>
      </section>
    );
}
