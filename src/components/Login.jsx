import React, { useState } from 'react'
import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import {Link, useNavigate } from 'react-router-dom'
import {login as authLogin} from "../store/authSlice"
import authService from "../appwrite/auth"
import { Button,Input,Logo } from './index';

const Login = () => {
    const navigate = useNavigate();
    const [error,setError] = useState("");
    const dispatch = useDispatch() 
    const {register,handleSubmit} = useForm();

    const login = async(data) =>{
        setError("")
         try{
            const session = await authService.login(data)
            if(session){
                const userdata = await authService.getCurrentUser()
                if(userdata) dispatch(authLogin(userdata))
                    navigate("/")
            }
         }catch(error){
            setError(error.message)
         }
    }
  return (
    <div className="flex items-center justify-center min-h-[60vh] bg-gradient-to-r from-purple-200 via-pink-100 to-white px-4">
  <div className="w-full max-w-lg bg-white rounded-2xl p-10 shadow-lg border border-black/10">
    {/* <div className="mb-4 flex justify-center">
      <span className="inline-block w-full max-w-[100px]">
        <Logo width="100%" />
      </span>
    </div> */}

    <h2 className="text-center text-2xl font-bold leading-tight text-gray-800">
      Sign in to your account
    </h2>

    <p className="mt-2 text-center text-sm text-gray-600">
      Don&apos;t have any account?&nbsp;
      <Link
        to="/signup"
        className="font-medium text-primary hover:underline transition duration-300"
      >
        Sign Up
      </Link>
    </p>

    {error && (
      <p className="text-red-600 mt-6 text-center text-sm font-medium">{error}</p>
    )}

    <form onSubmit={handleSubmit(login)} className="mt-6">
      <div className="space-y-5">
        <Input
          label="Email :"
          placeholder="Enter your email"
          type="email"
          {...register("email", {
            required: true,
            validate: {
              matchPatern: (value) =>
                /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(value) ||
                "Email address must be a valid address",
            },
          })}
        />

        <Input
          label="Password : "
          type="password"
          placeholder="Enter your passsword"
          {...register("password", {
            required: true,
          })}
        />

        <Button
          type="submit"
          className="w-full bg-purple-600 text-white font-semibold py-3 rounded-xl shadow-lg hover:bg-purple-700 transition-all duration-300"
        >
          Sign In
        </Button>
      </div>
    </form>
  </div>
</div>
  )
}

export default Login
