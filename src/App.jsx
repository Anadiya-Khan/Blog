import React, { useState, useEffect } from 'react'
import { useDispatch } from 'react-redux'
import './App.css'
import authService from "./appwrite/auth"
import { login, logout } from "./store/authSlice"
import { Footer, Header } from './components'
import { Outlet } from 'react-router-dom'

function App() {
  const [loading, setLoading] = useState(true)
  const dispatch = useDispatch()

  useEffect(() => {
    authService.getCurrentUser()
      .then((userData) => {
        if (userData) {
          dispatch(login({ userData }))
        } else {
          dispatch(logout())
        }
      })
      .catch((err) => {
        console.log("No active session:", err.message);
        dispatch(logout());
      })
      .finally(() => setLoading(false))
  }, [])

  return !loading ? (
    <div className='min-h-screen flex flex-col justify-between bg-gradient-to-b from-purple-200 via-pink-100 to-white transition-all duration-700'>
      <div className='w-full'>
        {/* Header */}
        <header className="sticky top-0 z-50 shadow-lg  backdrop-blur-md p-4 transition-transform duration-500 hover:scale-105">
          <Header />
        </header>

        {/* Main Content */}
        <main className="container mx-auto px-4 py-10">
          <div className="bg-white rounded-3xl shadow-2xl p-6 md:p-10 transition-transform duration-500 hover:scale-105 hover:shadow-3xl">
            <Outlet />
          </div>
        </main>

        {/* Footer */}
        <footer className="bg-gray-800 text-white py-6 mt-6 rounded-t-3xl shadow-inner transition-all duration-500 hover:bg-gray-700">
          <Footer />
        </footer>
      </div>
    </div>
  ) : (
    // Loading Screen
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 animate-pulse">
      <h1 className="text-white text-3xl font-bold animate-bounce">Loading...</h1>
    </div>
  )
}

export default App
