import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

import './home-style.css';

import NavbarSection from '../components/Navbar';
import HeaderHome from '../components/HeaderHome';
import HeaderCounter from '../components/HeaderCounter';
import TopUniversity from '../components/TopUniversity';
import AboutSection from '../components/AboutBlock';
import SolutionList from '../components/SolutionsList';
import Testimonials from '../components/Testimonials';
import BlogsHome from '../components/BlogsHome';
import FooterHomeCTA from '../components/FooterCTA';

import Footer from '../components/FooterMain';

export default function Homepage() {

  return (
    <>
      <div className='min-vh-100 text-dark min-vh-100'>

        <NavbarSection/>
        <HeaderHome/>
        <HeaderCounter/>
        <TopUniversity/>
        <AboutSection/>
        <SolutionList/>
        <Testimonials/>
        <BlogsHome/>
        <FooterHomeCTA/>
        <Footer/>

      </div>
    </>
  );
}
