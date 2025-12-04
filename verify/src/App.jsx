import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { useEffect } from 'react';
import {Route, Routes, BrowserRouter, Navigate} from "react-router-dom";
import Home from './pages/home';
import SignIn from './components/signIn';
import { ToastContainer, toast } from 'react-toastify';
import ResetPassword from './pages/resetPassword';
function App() {
  const [token, setToken] = useState(
    localStorage.getItem('token') || ''
  )
   useEffect(() => {
    localStorage.setItem("token", token);
    
  }, [token]);
  return (
    <>
    <ToastContainer />
    <BrowserRouter>
      <Routes>
        <Route path='/signIn' element={token ? <Navigate to="/" /> : <SignIn setToken={setToken} />} />
        <Route path='/' element={token ? <Home setToken={setToken} /> : <Navigate to="/signIn" />} />
        <Route path='*' element={<Navigate to={token ? "/" : "/signIn"} />} />
        <Route path='/resetPassword' element={< ResetPassword/>}/>
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
