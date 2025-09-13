import React from 'react'
import logo from '../assets/react.svg'
import AnchorLink from 'react-anchor-link-smooth-scroll';

const Navbar = () => {
  return (
    <div className='flex justify-between items-center mt-8 mx-16  '>
       <img src={logo} alt="logo" />

      <ul className="flex items-center gap-14 text-xl text-white">
  <li>
    <AnchorLink
      href="#home"
      className="hover:text-purple-400 transition duration-300"
    >
      Home
    </AnchorLink>
  </li>
  <li>
    <AnchorLink
      offset={50}
      href="#about"
      className="hover:text-purple-400 transition duration-300"
    >
      About Me
    </AnchorLink>
  </li>
  <li>
    <AnchorLink
      offset={50}
      href="#service"
      className="hover:text-purple-400 transition duration-300"
    >
      Services
    </AnchorLink>
  </li>
  <li>
    <AnchorLink
      offset={50}
      href="#portfolio"
      className="hover:text-purple-400 transition duration-300"
    >
      Portfolio
    </AnchorLink>
  </li>
  <li>
    <AnchorLink
      offset={50}
      href="#contact"
      className="hover:text-purple-400 transition duration-300"
    >
      Contact
    </AnchorLink>
  </li>
</ul>
      <div className='border-0 rounded-lg cursor-pointer bg-gradient-to-r from-[#ff00ff] to-[#00ffff] p-3 hover:scale-125  transition-transform duration-500 '><AnchorLink offset={50} href='#contact'> Contact With Me </AnchorLink></div>

    </div>
  )
}

export default Navbar