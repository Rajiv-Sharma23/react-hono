import { Link, useNavigate } from '@tanstack/react-router' // 1. useNavigate import karein
import ThemeToggle from './ThemeToggle'
import { authClient } from '../lib/auth-client'
import { useEffect, useState } from 'react'
import { LogOutIcon, LucideLogIn } from 'lucide-react'

export default function Header() {
  const { data: session, isPending } = authClient.useSession()
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    const timeout = setTimeout(() => {
      setError('')
    }, 3000)
    return () => clearTimeout(timeout)
  }, [error])


  useEffect(() => {
    if (session) {
      setIsAuthenticated(true)
    } else {
      setIsAuthenticated(false)
    }
  }, [session])

  // 3. Logout function banayein
  const handleLogout = async () => {
    setError('')
    try {
      await authClient.signOut()
      navigate({ to: '/' }) // Logout ke baad home page par bhejein
    } catch (err) {
      console.error('Logout failed:', err)
      setError('Failed to logout')
    }
  }

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--line)] bg-[var(--header-bg)] px-4 backdrop-blur-lg">
      <nav className="page-wrap flex flex-wrap items-center justify-between gap-x-3 gap-y-2 py-3 sm:py-4">
        <h2 className="m-0 flex-shrink-0 font-semibold tracking-tight">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full border border-[var(--chip-line)] bg-[var(--chip-bg)] px-3 py-1.5 text-sm text-[var(--sea-ink)] no-underline shadow-[0_8px_24px_rgba(30,90,72,0.08)] sm:px-4 sm:py-2"
          >
            <span className="h-2 w-2 rounded-full bg-[linear-gradient(90deg,#56c6be,#7ed3bf)]" />{' '}
            Tudu
          </Link>
        </h2>

        <div className="order-3 flex w-full flex-wrap items-center gap-x-4 gap-y-1 pb-1 text-lg font-semibold sm:order-none sm:w-auto sm:flex-nowrap sm:pb-0">
          <Link
            to="/"
            className="nav-link hover:underline underline-offset-2"
            activeProps={{ className: 'nav-link is-active font-bold ' }}
          >
            {' '}
            Home{' '}
          </Link>
          <Link
            to="/todos"
            className="nav-link hover:underline underline-offset-2"
            activeProps={{ className: 'nav-link is-active font-bold' }}
          >
            {' '}
            Todos{' '}
          </Link>
        </div>

        <div className="mr-4">
          <div className="font-semibold flex items-center gap-4 text-lg sm:mr-2">
            {isPending ? (
              <span className="text-sm">Loading...</span>
            ) : isAuthenticated ? (
              <button
                onClick={handleLogout}
                className="nav-link hover:text-red-500 cursor-pointer border-none bg-transparent p-0 flex items-center"
                title="Logout"
              >
                <LogOutIcon />
              </button>
            ) : (
              <Link
                to="/signin"
                className="hover:text-green-500 text-green-800"
              >
                <LucideLogIn />
              </Link>
            )}
            <ThemeToggle />
          </div>
        </div>
      </nav>

      {error && (
        <div className="toast toast-top toast-right mr-64">
          <div className="alert alert-error">
            <span className='font-semibold text-md text-white'>{error}</span>
          </div>
        </div>
      )}
    </header>
  )
}
