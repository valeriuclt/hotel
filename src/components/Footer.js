import React from "react"

import LogoWhite from '../assets/img/logo-white.svg'

const Footer = () => {
  return (
    <footer className="bg-primary py-8">
      <div className="container mx-auto text-white flex justify-between">
       <a href="/">
        <img src={LogoWhite} alt="logo-ul" /></a>
        Copyright &copy; 2023 
      </div>
      
      </footer>
  )
}
export default Footer