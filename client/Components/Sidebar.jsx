import { Bot, User, LogOut, UserPlus, Users, Search, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import axios from "../api/axios";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/UserContext";
import Login from "../Pages/Login";

export default function Sidebar() {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const { setOther, setUser , setSocket, socket} = useAuth();
  const [redirect] = useState(false);
  const [search, setSearch] = useState(false);
  const [searchUsers, setSearchusers] = useState([]);
  const [open, setOpen] = useState(false); 
  const [q,setQ] = useState('');

  useEffect(() => {
    const getData = async () => {
      try {
        const { data } = await axios.get("/user/get", { withCredentials: true });
        setUsers(data || []);
      } catch (err) {
        toast.error(err.response?.data?.message || "Failed to fetch users");
        console.log(err);
      }
    };
    const getAllUsers = async () => {
      try{
        const  {data} = await axios.get('/user/users',{withCredentials : true});
        setSearchusers(data);
      }
      catch(err){
        console.log(err);
      }
    }
    getData();
    getAllUsers();
  }, []);

  const addFriend = async (e,id) =>{
    e.preventDefault();
    try{
      const {data} = await axios.put('/user/add',{otherId : id},{withCredentials : true});
      toast.success(data.message);
    }
    catch(err)
    {
      toast.error(err.response?.data?.message);
      console.log(err);
    }
  }

  const handleLogout = async () => {
    try {
      await axios.post("/user/logout", {}, { withCredentials: true });
      setUser(null);
      socket.disconnect();
      setSocket(null);
      navigate("/login");
      toast.success("Logout successfull!");
    } catch (err) {
      toast.error(err.response?.data?.message || "Logout failed");
      console.log("Logout error", err);
    }
  };

  if (redirect) return <Login />;

  return (
    <>
      {/* Mobile toggle */}
      <button
        className="md:hidden fixed top-4 left-4 z-50 p-2 bg-gray-800 text-white rounded-lg"
        onClick={() => setOpen((s) => !s)}
        aria-label="Toggle sidebar"
      >
        <Menu className="w-5 h-5" />
      </button>

      {/* Backdrop for mobile drawer */}
      {open && (
        <div
          className="fixed inset-0 bg-black/40 z-40 md:hidden"
          onClick={() => setOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <aside
        className={[
          "fixed md:static z-50 md:z-auto top-0 left-0",
          "h-screen md:h-screen shrink-0",
          "w-[85%] sm:w-80 md:w-72 lg:w-80",
          "bg-gray-950/70 backdrop-blur-lg border-r border-gray-800",
          "p-4 flex flex-col",
          "transform transition-transform duration-300",
          open ? "translate-x-0" : "-translate-x-full md:translate-x-0",
        ].join(" ")}
      >
        <h2 className="text-2xl font-bold mb-6">💬 ChatApp</h2>

        {/* Actions */}
        <div className="flex gap-3 mb-3">
          <button
            className="flex items-center gap-2 px-4 py-2 bg-gray-800 text-white rounded-2xl shadow-md hover:bg-gray-700 transition-all duration-200"
            onClick={() => {
              setSearch(true);
              setOpen(true);
            }}
          >
            <UserPlus className="w-5 h-5" />
            <span className="text-sm font-medium">Add Friend</span>
          </button>

          <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-2xl shadow-md hover:bg-blue-500 transition-all duration-200">
            <Users className="w-5 h-5" />
            <span className="text-sm font-medium">Create Group</span>
          </button>
        </div>

        <button className="flex items-center gap-2 p-2 rounded-lg hover:bg-gray-800 transition">
          <Bot className="w-5 h-5" /> AI Assistant
        </button>

        {/* Body */}
        <div className="mt-6 space-y-2 flex-1 overflow-y-auto">
          {search ? (
            <div className="w-[97%] mt-3 ml-1">
              {/* Search Bar */}
              <div className="flex items-center gap-2 bg-gray-800 text-white px-4 py-2 rounded-2xl shadow-md focus-within:ring-2 focus-within:ring-blue-500">
                <Search className="w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search users..."
                  className="flex-1 bg-transparent outline-none text-sm placeholder-gray-400"
                  onChange={(e) => setQ(e.target.value)}
                />
                <X onClick={()=>setSearch(false)}/>
              </div>

              {/* Search Results */}
              <div className="mt-3 bg-gray-900 rounded-xl shadow-lg divide-y divide-gray-700">
                {searchUsers.length === 0 ? (
                  <div className="px-4 py-3 text-sm text-gray-400">No users</div>
                ) : (
                  searchUsers.filter((s,ind)=>{
                    return s.username.includes(q);
                  })
                  .map((suser) => (
                    <div
                      key={suser._id}
                      className="flex items-center justify-between px-4 py-3 hover:bg-gray-800 transition"
                    >
                      <div>
                        <p className="text-white font-medium">{suser.username}</p>
                      </div>
                      <button className="flex items-center gap-1 px-3 py-1.5 text-sm bg-blue-600 hover:bg-blue-500 text-white rounded-lg shadow transition" onClick={(e)=>addFriend(e,suser._id)}>
                        <UserPlus className="w-4 h-4" />
                        Add
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>
          ) : (
            <>
              <p className="text-gray-400 text-sm">Recent Chats</p>
              <div className="flex flex-col gap-2">
                {users.map((u) => (
                  <button
                    type="button"
                    onClick={() => setOther(u)}
                    key={u._id}
                    className="text-left p-2 bg-gray-800 rounded-lg hover:bg-gray-700 transition"
                  >
                    <User className="w-4 h-4 inline mr-2" />
                    {u.username}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Logout */}
        <button
          className="font-semibold mt-4 flex items-center gap-2 text-red-400 hover:text-red-300 transition"
          onClick={handleLogout}
        >
          <LogOut className="w-5 h-5" /> Logout
        </button>
      </aside>
    </>
  );
}
