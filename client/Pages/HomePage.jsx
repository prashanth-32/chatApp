import { useEffect } from 'react'
import Chats from '../Components/Chats'
import Sidebar from '../Components/Sidebar'
import { useAuth } from '../context/UserContext.jsx';
import {io} from "socket.io-client";

const HomePage = () => {
  const {user,socket,setSocket} = useAuth();
  useEffect(()=>{
    const connect = () =>{
      if(!user || socket) return;
      const newSocket = io("http://localhost:4000",{
        query : {
          userId : user.id
        }
      });
      setSocket(newSocket);
    } 
    connect();
  },[]);

  return (
    <div className="h-screen w-screen flex bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white">
      <Sidebar />
      <Chats />
    </div>
  )
}

export default HomePage