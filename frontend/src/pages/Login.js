import React, { useContext, useState } from 'react'
import loginIcons from '../assest/signin.gif'
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";
import { Link, useNavigate } from 'react-router-dom';
import SummaryApi from '../common';
import { toast } from 'react-toastify';
import Context from '../context';

const Login = () => {
    const [showPassword,setShowPassword] = useState(false)
    const [data,setData] = useState({
        email : "",
        password : ""
    })
    const navigate = useNavigate()
    const { fetchUserDetails, fetchUserAddToCart } = useContext(Context)

    const handleOnChange = (e) =>{
        const { name , value } = e.target

        setData((preve)=>{
            return{
                ...preve,
                [name] : value
            }
        })
    }


    const handleSubmit = async(e) =>{
        e.preventDefault()

        const dataResponse = await fetch(SummaryApi.signIn.url,{
            method : SummaryApi.signIn.method,
            credentials : 'include',
            headers : {
                "content-type" : "application/json"
            },
            body : JSON.stringify(data)
        })

        const dataApi = await dataResponse.json()

        if(dataApi.success){
            toast.success(dataApi.message)
            navigate('/')
            fetchUserDetails()
            fetchUserAddToCart()
        }

        if(dataApi.error){
            toast.error(dataApi.message)
        }

    }

    console.log("data login",data)
    
  return (
    
    <section
      id="login"
      className="min-h-screen flex items-center justify-center p-4 bg-white"
    >
    
    
   
        <div className="w-full max-w-md bg-white/90 backdrop-blur rounded-2xl shadow-[0_2px_10px_rgba(0,0,0,0.1)] p-8">

            <div className='bg-white p-5 w-full max-w-sm mx-auto'>
                    <div className=" w-24 h-24 mx-auto relative overflow-hidden rounded-full border border-gray-300">
                        <img
                                      src={data.profilePic || loginIcons}
                                      alt="profile"
                                      className="object-cover w-full h-full"
                                    />
                    </div>

                    <form className='pt-6 flex flex-col gap-2' onSubmit={handleSubmit}>
                        


                     <div>
            <label className="font-semibold">Email</label>
            <input
              type="email"
              placeholder="Enter email"
              name="email"
              value={data.email}
              onChange={handleOnChange}
              required
              className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-400"
            />
          </div>

                        <div>
                                    <label className="font-semibold">Password</label>
                                    <div className="relative">
                                      <input
                                        type={showPassword ? "text" : "password"}
                                        placeholder="Enter password"
                                        name="password"
                                        value={data.password}
                                        onChange={handleOnChange}
                                        required
                                        className="mt-1 w-full px-4 py-2 pr-10 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-400"
                                      />
                                      <span
                                        className="absolute top-3 right-3 text-gray-500 cursor-pointer"
                                        onClick={() => setShowPassword((s) => !s)}
                                      >
                                        {showPassword ? <FaEyeSlash /> : <FaEye />}
                                      </span>
                                    </div>
                                    <Link to={'/forgot-password'} className='block w-fit ml-auto hover:underline hover:text-red-600'>
                                Forgot password ?
                            </Link>
                                    </div>

                        <button className='bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-full hover:scale-105 transition mt-4 disabled:opacity-50 disabled:cursor-not-allowed'>Login</button>

                    </form>

                    <p className='my-5'>Don't have account ? <Link to={"/sign-up"} className=' text-red-600 hover:text-red-700 hover:underline'>Sign up</Link></p>
            </div>


        </div>
    </section>
  )
}

export default Login