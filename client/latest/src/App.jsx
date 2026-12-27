import {Route, Routes} from 'react-router-dom'
import Login from './pages/Login'
import Register from './pages/Register'
import {Toaster} from 'react-hot-toast'
import Dashboard from './pages/Dashboard'
import Project from './pages/Project'
import ProjectDetails from './pages/ProjectDetails'
import { useContext } from 'react'
import { AppContext } from './context/AppProvider'

function App() {

const {token} = useContext(AppContext)
console.log('logouttoken' ,token);

  return (
    <>
      <Toaster />
      <Routes>
        <Route
          path="/dashboard"
          element={token ? <Dashboard /> : <Login />}
        ></Route>
        <Route path="/login" element={<Login />}></Route>
        <Route path="/register" element={<Register />}></Route>
        <Route path="/project" element={<Project />}></Route>
        <Route path="/project/:id" element={<ProjectDetails />}></Route>
      </Routes>
    </>
  );
}

export default App
