import { createContext, useContext, useState } from "react";


export const userContext = createContext();

const UserContext = ({children}) =>{
    const [user,setUser] = useState(null);
    const [other,setOther] = useState(null);
    const [socket,setSocket] = useState(null);
    return (
        <userContext.Provider value={{user,setUser,other,setOther,setSocket,socket}}>
            {children}
        </userContext.Provider>
    )
}

export default UserContext;

export const useAuth = () =>{
    return useContext(userContext);
};
