import { useState } from 'react'

import './App.css'
import Navbar from './components/Navbar'
import Container from './components/Container'
import Card from './section/Card'
import Footer from './components/Footer'
import Banner from './section/Banner/Banner'
import "./section/Banner/Banner.css"
import Features from './section/Features/Features'
import About from './section/About/About'







function App() {
 

  return (
    <div>
    <Navbar />
  <Container>
    <Banner />
  
    <Card />

    <Features />
    <About />
   

    
  </Container>
  <Footer />
    </div>
  )
}

export default App
