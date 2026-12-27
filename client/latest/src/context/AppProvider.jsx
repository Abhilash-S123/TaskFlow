import React, { useState } from 'react'
import { createContext } from 'react'
import axios from 'axios'
import { useEffect } from 'react'

 export const AppContext = createContext()

const AppProvider = ({children}) => {

const backendurl = import.meta.env.VITE_BACKEND_URL;
axios.defaults.baseURL = backendurl;

const [token, setToken] = useState('')
const [user, setUser] = useState('')
const value = {axios, token, user, setUser, setToken}

useEffect(() => {
  const token = localStorage.getItem('token')
  if(token) {
    setToken(token)
    axios.defaults.headers.common['token'] = token
  }
}, [])
  return (
    <>
       <AppContext.Provider value={value}>
          {children}
        </AppContext.Provider>  
    </>
  )
}

export default AppProvider