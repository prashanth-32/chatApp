import './App.css'
import Login from '../Pages/Login'
import { ToastContainer } from 'react-toastify'
import { Route, Routes } from "react-router-dom";
import HomePage from '../Pages/HomePage'
import { useEffect } from 'react';
import { useAuth } from '../context/UserContext';
import axios from '../api/axios';
import ProtectedRoutes from '../Components/ProtectedRoutes';

function App() {
  const {setUser} = useAuth();

  useEffect(() => {
    const getData = async () => {
      try {
        const { data } = await axios.get("/user/info", { withCredentials: true });
        // console.log("User data:", data);
        setUser(data);
      } catch (err) {
        console.error("Axios error:", err);
      }
    };

    getData();

  }, []);
  return (
    <>
      <ToastContainer />
      <Routes>
        <Route path='/login' element={<Login />} />
        <Route element={<ProtectedRoutes />}>
          <Route element={<HomePage />} path='/' />
        </Route>
      </Routes>
    </>
  )
}

export default App
