import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Mousewheel, Navigation } from 'swiper/modules';
import 'swiper/css';

export default function TestimonialSection() {
  const testimonials = [
    {
      name: 'Amanpreet Singh',
      country: 'Canada',
      quote: 'The visa and admission process was smooth, transparent, and professionally handled from start to finish.',
      outcome: 'Visa Approved in 14 Days'
    },
    {
      name: 'Jasleen Kaur',
      country: 'Australia',
      quote: 'I received scholarship guidance and quick university offers with amazing counsellor support.',
      outcome: '30% Scholarship'
    },
    {
      name: 'Harshdeep',
      country: 'UK',
      quote: 'Best study visa consultancy experience. Every document was perfectly managed.',
      outcome: 'Top 50 University'
    },
    {
      name: 'Simran',
      country: 'USA',
      quote: 'Highly professional team with amazing visa filing support and university selection help.',
      outcome: 'STEM Admit + Visa'
    }
  ];

  return (
    <section className="testi-wrapper">
      <div className="container overflow-hidden py-5">
        <div className='row'>
            <div className='col col-lg-8 mx-auto'>
                <div className="d-flex justify-content-between align-items-center mb-4 mb-lg-5">
                    <div className='text-center'>
                        <span className="mb-3 text-uppercase default-badge">Student Testimonials</span>
                        <h5 className="display-6 fw-bold mb-2 pt-2">Trusted Results, Real Stories</h5>
                        <p className="text-secondary mb-0">Professional guidance that turns study abroad goals into successful outcomes.</p>
                    </div>
                </div>
            </div>
        </div>

        

        <Swiper
          modules={[Autoplay, Mousewheel, Navigation]}
          spaceBetween={24}
          slidesPerView={2}
          loop={true}
          speed={900}
          mousewheel={{ forceToAxis: true }}
          autoplay={{ delay: 2800, disableOnInteraction: false }}
          navigation={{
            nextEl: '.testimonial-next',
            prevEl: '.testimonial-prev',
            disabledClass: 'opacity-50'
          }}
          breakpoints={{
            0: { slidesPerView: 1 },
            992: { slidesPerView: 2 }
          }}
        >
          {testimonials.map((item, i) => (
            <SwiperSlide key={i}>
              <div className="card border-0 rounded-5 shadow-sm h-100" style={{ minHeight: 320 }}>
                <div className="card-body p-4 p-lg-5 d-flex flex-column">
                  <div className="d-flex align-items-center justify-content-between mb-4">
                    <div className="d-flex align-items-center gap-3">
                      <div
                        className="rounded-circle shadow-sm"
                        style={{ width: 72, height: 72, background: 'linear-gradient(135deg,#dbeafe,#e9d5ff)' }}
                      />
                      <div>
                        <h5 className="fw-bold mb-0">{item.name}</h5>
                        <small className="text-secondary">Study in {item.country}</small>
                      </div>
                    </div>
                    <div className="fs-1 text-primary opacity-25">“</div>
                  </div>

                  <p className="fs-6 lh-lg text-dark flex-grow-1">{item.quote}</p>

                  <div className="d-flex justify-content-between align-items-center mt-4 pt-3 border-top">
                    <span className="badge rounded-pill bg-light text-dark px-3 py-2">{item.outcome}</span>
                    <div className="small text-warning">★★★★★</div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="d-flex justify-content-center justify-content-lg-end gap-3 mt-4">
          <button
            className="btn btn-light rounded-circle shadow-sm testimonial-prev d-flex align-items-center justify-content-center"
            style={{ width: 56, height: 56, transition: 'all .3s ease' }}
            aria-label="Previous testimonial"
          >
            <span className="fs-4 lh-1">←</span>
          </button>
          <button
            className="btn btn-primary rounded-circle shadow-sm testimonial-next d-flex align-items-center justify-content-center"
            style={{ width: 56, height: 56, transition: 'all .3s ease' }}
            aria-label="Next testimonial"
          >
            <span className="fs-4 lh-1">→</span>
          </button>
        </div>
      </div>
    </section>
  );
}
