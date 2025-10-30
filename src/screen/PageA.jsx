import React from 'react'
import Header from './../components/Header'
import Footer from './../components/Footer'
import NavBar from './../components/NavBar'
import pic1 from './../assets/pic1.png'
import pic2 from './../assets/pic2.png'

export default function PageA() {
  return (
    <div>
        <NavBar />
        <Header />
        PageA
        <br />
        <img  style={{width:"100px"}}
              src="https://cdn.pixabay.com/photo/2025/07/31/16/09/animal-9747276_640.jpg" alt="" />
        <br />
        <img style={{width:"100px"}} src={pic1} alt="รูป pic1" />
        <img style={{width:"100px"}} src={pic2} alt="รูป pic2" />
        <Footer />
    </div>
  )
}
