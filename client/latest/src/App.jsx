import { useState } from 'react'
import {Route, Routes} from 'react-router-dom'
import Login from './pages/Login'
import Register from './pages/Register'

import {Toaster} from 'react-hot-toast'
import Dashboard from './pages/Dashboard'
import Project from './pages/Project'

function App() {


  return (
    <>
    <Toaster/>
   <Routes>
      <Route path='/login' element={<Login/>} ></Route>
      <Route path='/register' element={<Register/>}></Route>
      <Route path='/dashboard' element={<Dashboard/>}></Route>
      <Route path='/project' element={<Project/>}></Route>
      <Route></Route>
   </Routes>
      
    </>
  )
}

export default App
