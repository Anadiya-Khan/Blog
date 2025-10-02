import { Container, Logo, LogoutBtn } from '../index'
import React from 'react'
import { useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'

const Header = () => {
  const authStatus = useSelector((state) => state.auth.status)
  const navigate = useNavigate()

  const navItems = [
    { name: "Home", slug: "/", active: true },
    { name: "Login", slug: "/login", active: !authStatus },
    { name: "Signup", slug: "/signup", active: !authStatus },
    { name: "All Posts", slug: "/all-posts", active: authStatus },
    { name: "Add post", slug: "/add-post", active: authStatus }
  ]

  return (
    <header className='py-4 shadow-md bg-gradient-to-r from-purple-600 via-pink-500 to-red-500 sticky top-0 z-50'>
      <Container>
        <nav className='flex justify-between items-center'>
          {/* Logo */}
          <div className='mr-4'>
            <Link to="/">
              <Logo width='70px' className="transition-transform duration-300 hover:scale-110"/>
            </Link>
          </div>

          {/* Navigation Items */}
          <ul className='flex gap-4 items-center'>
            {navItems.map((item) =>
              item.active ? (
                <li key={item.name}>
                  <button
                    onClick={() => navigate(item.slug)}
                    className='inline-block px-6 py-2 text-white font-medium rounded-full bg-white/10 backdrop-blur-sm hover:bg-white/30 transition-all duration-300 shadow-md hover:shadow-lg'
                  >
                    {item.name}
                  </button>
                </li>
              ) : null
            )}

            {/* Logout Button */}
            {authStatus && (
              <li>
                <LogoutBtn />
              </li>
            )}
          </ul>
        </nav>
      </Container>
    </header>
  )
}

export default Header
