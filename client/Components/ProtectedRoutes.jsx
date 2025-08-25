import { useAuth } from '../context/UserContext';
import { Navigate, Outlet, useNavigate } from 'react-router-dom';
const ProtectedRoutes = () => {
    const {user} = useAuth();
    if(user)
        return <Outlet/>;
  return (
    <Navigate to='/login'/>
  )
}

export default ProtectedRoutes;