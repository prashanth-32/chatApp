import { useState } from "react";
import { Eye, EyeOff, Home } from "lucide-react";
import { toast } from "react-toastify";
import axios from "../api/axios";
import HomePage from "./HomePage";
import { Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../context/UserContext";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [register, setRegister] = useState(false);
  const {user,setUser} = useAuth();  
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const req = register ? "register" : "login";
      const { data } = await axios.post(`/user/${req}`, { username, password }, { withCredentials: true });
      setUser(data.user)
      toast.success(data.message);
      navigate('/');
    }
    catch (err) {
      toast.error(err.response?.data?.message || "Failed!");
      console.log(err);
    }
    finally {
      setLoading(false);
    }
  };
  if(user)
    return <Navigate to={'/'}/>
  return (
    <div className="flex items-center justify-center h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900">
      <div className="w-full max-w-md bg-gray-800 p-8 rounded-2xl shadow-xl border border-gray-700">
        <h2 className="text-3xl font-bold text-center text-white mb-8">
          {
            register ? "Register" : "Login"
          }
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-gray-300 mb-2">Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter your username"
              className="w-full px-4 py-3 rounded-xl bg-gray-900 text-white outline-none border border-gray-700 focus:border-blue-500 focus:ring focus:ring-blue-500/20"
              required
            />
          </div>
          <div>
            <label className="block text-gray-300 mb-2">Password</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full px-4 py-3 rounded-xl bg-gray-900 text-white outline-none border border-gray-700 focus:border-blue-500 focus:ring focus:ring-blue-500/20 pr-10"
                required
              />
              <span
                className="absolute right-3 top-3 cursor-pointer text-gray-400 hover:text-gray-200"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff size={22} /> : <Eye size={22} />}
              </span>
            </div>
          </div>

          <button
            onClick={(e) => handleSubmit(e)}
            type="submit"
            className="w-full py-3 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white rounded-xl font-semibold text-lg transition duration-300 shadow-lg"
          >
            {
              loading ? "Loading..." : register ? "Register" : "Login"
            }
          </button>
        </form>

        {/* Footer */}
        <p className="text-gray-400 text-center mt-6 text-sm">
          {
            register ? "Already have an account ? " : "Don’t have an account? "
          }
          <span className="text-blue-400 hover:underline">
            <button onClick={() => setRegister(prev => !prev)}>
              {
                register ? "Sign in " : "Sign up "
              }
            </button>
          </span>
        </p>
      </div>
    </div>
  );
}
