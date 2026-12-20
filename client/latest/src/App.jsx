import { useState } from 'react'
import {Route, Routes} from 'react-router-dom'
import Login from './pages/Login'
import Register from './pages/Register'

import {Toaster} from 'react-hot-toast'
import Dashboard from './pages/Dashboard'

function App() {


  return (
    <>
    <Toaster/>
   <Routes>
      <Route path='/' element={<Login/>} ></Route>
      <Route path='/register' element={<Register/>}></Route>
      <Route path='/dashboard' element={<Dashboard/>}></Route>
      <Route></Route>
      <Route></Route>
   </Routes>
      
    </>
  )
}

export default App
