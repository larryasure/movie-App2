import React from 'react'
import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <div>
      <nav className='flex justify-between items-center text-white bg-black z-50 fixed top-0 h-15 w-full px-8'>
        <Link to="/" className='text-2xl font-bold'>
          <span className="bg-linear-to-r from-[#d6c7ff] to-[#ab8bff] bg-clip-text text-transparent">
            MovieCenter
          </span>
        </Link>

        <div className='flex gap-6'>
          <Link 
            to="/" 
            className='hover:text-[#d6c7ff] transition-colors duration-200'
          >
            Home
          </Link>
          <Link 
            to="/trending" 
            className='hover:text-[#d6c7ff] transition-colors duration-200'
          >
            Trending
          </Link>
        </div>
      </nav>
    </div>
  )
}