import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Navbar from './components/navbar'
import Footer from './components/footer'
import Header from './components/header'

function App() {
  return (
        <>
       <Navbar />
      <Header />
      <p>
        <div>
      <main>
        <section>
          <h2>ABOUT</h2>
          <p>I'm learning React and building modern websites</p>
        </section>
      </main>
    </div>
    </p>
      <Footer />
    </>
  )
}


export default App
