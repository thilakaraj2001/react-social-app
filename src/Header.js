import React, { useContext } from 'react'
import {FaLaptop, FaTabletAlt,FaMobileAlt} from 'react-icons/fa' 
import DataContext from './context/DataContext';

const Header = ({title }) => {
  const {width} = useContext(DataContext);

  return (
    <header className='Header'> 
        <h1>{title}</h1>  
        {width >= 992 ? <FaLaptop size={30} /> : width >= 768 ? <FaTabletAlt size={30} /> : <FaMobileAlt size={30} />}
    </header>   
   
  )
}

export default Header