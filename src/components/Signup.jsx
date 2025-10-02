import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useDispatch } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import authService from '../appwrite/auth'
import { login } from '../store/authSlice'
import { Button, Input, Logo } from "./index.js"

const Signup = () => {
    const navigate = useNavigate()
    const [error, setError] = useState("");
    const dispatch = useDispatch();
    const { register, handleSubmit } = useForm();

    const create = async (data) => {
        setError("")
        try {
            const userData = await authService.createAccount(data)
            if (userData) {
                const userData = await authService.getCurrentUser()
                if (userData) dispatch(login(userData))
                navigate("/")
            }
        } catch (error) {
            setError(error.message)
        }
    }

    return (
        <div className='min-h-[60vh] flex items-center justify-center bg-gradient-to-r from-purple-200 via-pink-100 to-white px-2'>
  <div className='w-full max-w-md bg-white rounded-3xl shadow-2xl sm:p-10 border border-gray-200'>
    
    {/* Logo */}
    {/* <div className='mb-4 flex justify-center'>
      <Logo width="100%" className="animate-bounce"/>
    </div> */}

    {/* Title */}
    <h2 className='text-center text-xl sm:text-3xl font-extrabold text-gray-800 leading-tight mb-2'>
      <span>Sign up to create account</span>
    </h2>
    <p className='text-center text-sm text-gray-500 mb-6'>
      Already have an account?&nbsp;
      <Link to="/login" className='font-medium text-purple-600 hover:text-purple-800 transition-colors duration-300 hover:underline'>
        Sign IN
      </Link>
    </p>

    {/* Form */}
    <form onSubmit={handleSubmit(create)} className='space-y-5'>
      <Input
        label="Name"
        type="text"
        placeholder="Enter your name"
        {...register("name", { required: true })}
        className="bg-gray-50 border border-gray-300 rounded-xl px-4 py-2 w-full focus:ring-2 focus:ring-purple-400 transition-all duration-300"
      />
      <Input
        label="Email"
        type="email"
        placeholder="Enter your email"
        {...register("email", {
          required: true,
          validate: {
            matchPattern: (value) => /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(value) || "Email must be valid",
          }
        })}
        className="bg-gray-50 border border-gray-300 rounded-xl px-4 py-2 w-full focus:ring-2 focus:ring-purple-400 transition-all duration-300"
      />
      <Input
        label="Password"
        type="password"
        placeholder="Enter your password"
        {...register("password", { required: true })}
        className="bg-gray-50 border border-gray-300 rounded-xl px-4 py-2 w-full focus:ring-2 focus:ring-purple-400 transition-all duration-300"
      />
      <Button type="submit" className="w-full bg-purple-600 text-white font-semibold py-3 rounded-xl shadow-lg hover:bg-purple-700 transition-all duration-300">
        Create an account
      </Button>
    </form>
  </div>
</div>

    )
}

export default Signup
