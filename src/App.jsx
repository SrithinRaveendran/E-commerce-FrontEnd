import React, { useContext } from 'react'
import NavbarCom from './Navbar/Navbar';
import { BrowserRouter, Route, Routes } from 'react-router-dom'

import 'bootstrap/dist/css/bootstrap.min.css';
import Furniture from './Furniture/furniture';
import Grocery from './Grocery/Grocery';
import Cosmetics from './Cosmetics/Cosmetics';
import DetailPage from './DetailPage/DetailPage';


import Context from './Context/Context';

import { productContext } from './Context/Context';




const App = () => {
  const {showNavBar} =  useContext(productContext)
  console.log(showNavBar,'shownavbar')
  return (
    <div>
      
      {/* <Context>
        {showNavBar? <NavbarCom/> : ''}
      <NavbarCom/>
      </Context>
      <NavbarCom/> */}

      {/* <NavbarCom/> */}
      {showNavBar? <NavbarCom/> : ""}
      
      <BrowserRouter>
      
      {/* <Context> */}
        <Routes>
          <Route path='/Furniture' element={<Furniture/>}/>
          <Route path='/Grocery' element={<Grocery/>}/>
          <Route path='/Cosmetics' element={<Cosmetics/>}/>
          <Route path='/:category/:id' element={<DetailPage/>}/>
        </Routes>
        {/* </Context> */}
      </BrowserRouter>
      
      
    </div>
  )
}

export default App
