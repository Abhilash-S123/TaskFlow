import React, { useState } from 'react'
import { createContext } from 'react'
import axios from 'axios'

 export const AppContext = createContext()

const AppProvider = ({children}) => {

const backendurl = import.meta.env.VITE_BACKEND_URL;
axios.defaults.baseURL = backendurl;

const [token, setToken] = useState('')
const value = {axios, setToken}
  return (
    <>
       <AppContext.Provider value={value}>
          {children}
        </AppContext.Provider>  
    </>
  )
}

export default AppProvider