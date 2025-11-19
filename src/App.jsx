import React from 'react'
import Header from './components/Header/Header'
import Home from './components/Home/Home'
import Education from './components/Education/Education'
import Services from './components/Services/Services'
import Testimonial from './components/Testimonial/Testimonial'
import Contact from './components/Contact/Contact'
import Footer from './components/Footer/Footer'

const App = () => {
  return (
    <div>
      <Header/>
      <Home/>
      <Education/>
      <Services/> 
      <Testimonial/>
      <Contact/>
      <Footer/>
    </div>
  )
}

export default App
