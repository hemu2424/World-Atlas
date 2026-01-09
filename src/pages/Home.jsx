import React from 'react'
import { FaLongArrowAltDown, FaLongArrowAltRight } from 'react-icons/fa'
import { HeroSection } from '../components/UI/HeroSection'
import About from './About'

const Home = () => {
  return (
    <>
    <div className="animated-bg">
   <HeroSection/>
   <About/>
   </div>
   </>
  )
}

export default Home
