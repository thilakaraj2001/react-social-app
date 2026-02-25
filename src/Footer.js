import React from 'react'

const Footer = () => {
  const currentYear = new Date().getFullYear();
  return (
    <footer className='Footer'>
        <h1>CopyRight &copy; {currentYear}</h1>
    </footer>
    
  )
}

export default Footer