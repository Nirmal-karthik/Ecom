import React from 'react'
import Header from './Component/Header/Header'
import Footer from './Component/Footer/Footer'
import About from './Component/Pages/About'
import Contact from './Component/Pages/Contact'
import Home from './Component/Pages/Home'
import Register from './Component/Pages/Register'
import Service from './Component/Pages/Service'
import Signin from './Component/Pages/Siginin'
import { Route,Routes } from 'react-router-dom'
import Empinfo from './Component/Pages/Empinfo'
export default function App() {
  return (
    <>
    <Header></Header>
    <Routes>
      <Route path='/home' element={<Home/>}/>
      <Route path='/about' element={<About/>}/>
      <Route path='/service' element={<Service/>}/>
      <Route path='/Signin' element={<Signin/>}/>
      <Route path='/register' element={<Register/>}/>
      <Route path='/contact' element={<Contact/>}/>
      <Route path='/empinfo' element={<Empinfo/>}/>
    </Routes>
    <Footer></Footer>
    </>
  )
}
