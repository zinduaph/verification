

import { useState } from 'react';
import axios from 'axios';
import { useContext } from 'react';
import { shopContext } from '../context/shopContext';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
 const SignIn = ({setToken}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const {backendUrl} = useContext(shopContext)
  console.log(backendUrl)
  const [name, setName] = useState('');
  const [state, setState] = useState('signIn')
  const navigate = useNavigate()
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Add your sign in logic here

    try {
      let response;
      if(state === 'signIn') {
        response = await axios.post(backendUrl + '/api/user/register',{name,email,password})
       if(response.data.success) {
        setToken(response.data.token)
        navigate('/')
        localStorage.setItem('token',response.data.token)
       } else {
          toast.error(response.data.message)
       }
      } else {
        response = await axios.post(backendUrl + '/api/user/login',{email,password})
        if(response.data.success) {
          navigate('/')
          setToken(response.data.token)
          localStorage.setItem('token',response.data.token)
        }
      }
    } catch (error) {
      toast.error(error.message)
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-2xl p-8 w-full max-w-md">
        <div className="text-center mb-8">
          {state === 'signIn' ? ( <h1 className="text-3xl font-bold text-gray-800 mb-2">create account</h1>) :
          ( <h1 className="text-3xl font-bold text-gray-800 mb-2">wellcome back</h1>)}
         { state === 'signIn' ? ( <p className="text-gray-600">Register  account</p>) : 
         ( <p className="text-gray-600">Sign in to your account</p>)}
         
        </div>

        <div className="space-y-4 mb-6">
          {state === 'signIn' &&(<div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
              Name
            </label>
            <input
              id="email"
              type="email"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
              placeholder="you@example.com"
              required
            />
          </div>)}

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
              Email Address
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
              placeholder="you@example.com"
              required
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
              placeholder="••••••••"
              required
            />
          </div>
        </div>

        <div className="flex items-center justify-between mb-6">
          <label className="flex items-center">
            <input type="checkbox" className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500" />
            <span className="ml-2 text-sm text-gray-600">Remember me</span>
          </label>
          <Link to={'/resetPassword'}><button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
            Forgot password?
          </button></Link>

        </div>

        <button
          onClick={handleSubmit}
          className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition duration-200 shadow-lg hover:shadow-xl"
        >
          Sign In
        </button>

        <div className="mt-6 text-center">
          <p className="text-gray-600">
            { state === 'signIn' ? ( <p> Already have an account ? <span onClick={()=> setState('login')} className="text-blue-600 hover:text-blue-700 font-medium">
              login
            </span></p>) : ( <p>I don't have an account ?<span onClick={()=> setState('signIn')} className="text-blue-600 hover:text-blue-700 font-medium">
              sign up
            </span></p>)}
            
          </p>
        </div>
      </div>
    </div>
  );
}
export default SignIn;