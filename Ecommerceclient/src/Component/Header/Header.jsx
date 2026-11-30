import React from 'react'
import pic from '../../assets/Pic1.png'
import {Link} from 'react-router-dom'
import './Header.css'
export default function header() {
  const MenuItems=[
    {mid:1,mname:"Home",mnav:'/home'},
    {mid:2,mname:"About",mnav:'/about'},
    {mid:3,mname:"Contact",mnav:'/contact'},
    {mid:4,mname:"Register",mnav:'/register'},
    {mid:5,mname:"Service",mnav:'/service'},
    {mid:6,mname:"Signin",mnav:'/signin'},
    {mid:7,mname:"Empinfo",mnav:'/empinfo'}
  ]
  return (
    <div className="menubar">
      <div className="logo">
        <a href='#'><img src={pic} alt=""></img></a>
      </div>
      <div className="menus">
        <ul>
          {
            MenuItems.map((mi)=><li key={mi.mid}><Link to={mi.mnav}>{mi.mname}</Link></li>)
          }
        </ul>
      </div>
    </div>
  )
}
