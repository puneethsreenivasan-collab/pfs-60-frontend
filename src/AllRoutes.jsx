import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/User/Home.jsx'
import Cart from './pages/User/Cart.jsx'
import Kids from './pages/User/Kids.jsx'
import Mens from './pages/User/Mens.jsx'
import Womens from './pages/User/Womens.jsx'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import KidsPro from './pages/User/Products/KidsPro.jsx'
import Menspro from './pages/User/Products/Menspro.jsx'
import WomensPro from './pages/User/Products/WomensPro.jsx'




const AllRoutes = () => {
  return (
    <div>
      <Routes>
        <Route  path='/' element={<Home/>}></Route>
        <Route  path='/Cart' element={<Cart/>}></Route>
        <Route  path='/Kids' element={<Kids/>}></Route>
        <Route  path='/Mens' element={<Mens/>}></Route>
        <Route  path='/Womens' element={<Womens/>}></Route>
       
       {/* auth */}
        <Route  path='/Login' element={<Login/>}></Route>
        <Route  path='/Register' element={<Register/>}></Route>
       
       {/* products */}
        <Route  path='/KidsPro' element={<KidsPro/>}></Route>
        <Route  path='/Menspro' element={<Menspro/>}></Route>
        <Route  path='/WomensPro' element={<WomensPro/>}></Route>

      </Routes>
    </div>
  )
}

export default AllRoutes
