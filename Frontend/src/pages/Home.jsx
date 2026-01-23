import React from 'react'
import Banner from '../componensts/home/banner';
import Hero from '../componensts/home/Hero';
import Features from '../componensts/home/features';
import { Footer } from '../componensts/home/Footer';
import CallToAction from '../componensts/home/CallToAction';
import Testimonial from '../componensts/home/Testimonial';
export const Home = () => {
  return (
    <div>
    <Banner />
    <Hero/>
    <Features/>
    <Testimonial/>
    <CallToAction/>
    <Footer/>
    </div>
  )
}

export default Home;    
