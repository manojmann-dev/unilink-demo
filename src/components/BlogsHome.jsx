import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Mousewheel, Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';

import BlgImg from "./../../public/imgs/uc-campus-img2.png";

export default function HomeBlogSection() {
 

  return (
    <>

      <section className="hmblog-wrapper py-5">
        <div className="container">
          <div className='row'>
            <div className='hmblog-inner text-center mb-5'>
                <span className="default-badge px-3 py-2 mb-3">Latest Insights</span>
                <h3 className="display-6 fw-bold mb-3">Study Abroad Blogs & Updates</h3>
            </div>
          </div>
        </div>

        <div className='container'>
            <div className='row'>
                <div className='col-lg-12'>
                    <Swiper
                        modules={[Navigation, Pagination, Autoplay]}
                        slidesPerView={4}
                        spaceBetween={24}
                        loop={true}
                        speed={800}
                        autoplay={{ delay: 3200, disableOnInteraction: false }}
                        navigation={{ nextEl: '.blog-next', prevEl: '.blog-prev' }}
                        pagination={{ clickable: true }}
                        breakpoints={{
                            0: { slidesPerView: 1 },
                            768: { slidesPerView: 2 },
                            1200: { slidesPerView: 3 }
                        }}
                        >
                        {[1,2,3,4,5].map((item) => (
                        <SwiperSlide key={item}>
                            <div className="card border-0 shadow-sm  overflow-hidden h-150">
                                <div style={{ height: 250, background: 'linear-gradient(135deg,#f4d15b,#a76c28)' }}>
                                    <img src={BlgImg} className='img-fluid' alt=''/>
                                </div>
                                <div className="card-body p-4">
                                <span className="badge bg-light text-dark mb-3">Visa Tips</span>
                                <h6 className="fw-bold">Top Scholarship Opportunities for 2026 Intake</h6>
                                <p className="text-secondary mb-0">Explore fully funded and merit-based scholarships for Canada, UK, Australia and more.</p>
                                </div>
                            </div>
                        </SwiperSlide>
                        ))}
                    </Swiper>
                    <div className="d-flex justify-content-center justify-content-lg-end gap-3 mt-4">
                        <button className="btn btn-light rounded-circle shadow-sm blog-prev" style={{ width: 56, height: 56 }}>
                            <span className="fs-4 lh-1">←</span>
                        </button>
                        <button className="btn btn-primary rounded-circle shadow-sm blog-next" style={{ width: 56, height: 56 }}>
                            <span className="fs-4 lh-1">   → </span></button>
                    </div>
                </div>
            </div>
        </div>

        
      </section>

    </>
  );
}
