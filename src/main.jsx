import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import React from 'react'
import Navbar from './components/Navbar/Navbar.jsx'
import Home from './components/Home/Home.jsx'
import About from './components/About/About.jsx'
import Experience from './components/Experience/Experience.jsx'
import Project from './components/Projects/Project.jsx'
import Footer from './components/Footer/Footer.jsx'
createRoot(document.getElementById('root')).render(
  <StrictMode>
   <div className="bg-blue-950">
    <App />
    <Navbar/>
    <Home/>
    <About/>
    <Experience/>
    <Project/>
    <Footer/>
    </div> 
  </StrictMode>,
)
