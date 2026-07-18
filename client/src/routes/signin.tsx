import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { CircleX, KeyRound, Mail} from 'lucide-react'
import { authClient } from '../lib/auth-client'
import { useState, useEffect } from 'react'

export const Route = createFileRoute('/signin')({
  component: RouteComponent,
})

function RouteComponent() {
  const navigate = useNavigate() // TanStack Router ka navigate hook
  const { data: session, isPending } = authClient.useSession()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  // Safe Client-side Redirection: Agar user already logged in hai
  useEffect(() => {
    if (session) {
      navigate({ to: '/todos' })
    }
  }, [session, navigate])

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    setError('')
    setLoading(true)

    try {
      // await lagana zaroori hai taaki error catch block mein pakda ja sake
      const { data, error: authError } = await authClient.signIn.email({
        email,
        password,
      })

      if (authError) {
        setError(authError.message || 'Login failed.')
        return
      }

      // Sign in success hone ke baad manual page push (Agar hooks render track na karein)
      navigate({ to: '/todos' })
    //   console.log('Login successful:', data)
    } catch (err) {
      setError('An unexpected error occurred.')
      console.error('Login failed', err)
    } finally {
      setLoading(false)
    }
  }

  // Session fetch hote waqt loader dikhana aacha UX hota hai
  if (isPending) {
    return <div className="text-center mt-8 text-white">Loading...</div>
  }

  return (
    <div className="card bg-purple-900 border-2 border-violet-400 border-dashed mt-8 flex flex-col items-center justify-center max-w-sm p-2 m-auto">
      <div className="card-body w-full flex flex-col items-center justify-center">
        <div className="card-title text-2xl text-yellow-200 m-2">
          Login to your Account
        </div>
        <form className="flex flex-col gap-2 w-full " onSubmit={handleSubmit}>
          <label className="input validator">
            <Mail />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="mail@gmail.com"
              required
              disabled={loading}
            />
          </label>
          <div className="validator-hint hidden mt-1">
            Enter valid email address
          </div>

          <label className="input validator">
            <KeyRound />
            <input
              type="password"
              required
              placeholder="Password"
              minLength={8}
              title="Must be more than 8 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={loading}
            />
          </label>
          <p className="validator-hint hidden">Must be 8 characters</p>

          <div className="card-actions">
            <button
              className="btn btn-soft bg-pink-600 w-full"
              disabled={loading}
            >
              {loading ? (
                <>
                  <span className="loading loading-spinner loading-sm text-white"></span>
                  <span className="ml-2 text-white"> Signing in ...</span>
                </>
              ) : (
                'Login'
              )}
            </button>
          </div>
        </form>
      </div>
      <p className="text-yellow-300 mb-2">
        <a href="/signup">Signup to get started</a>
      </p>
      {error && (
        <div
          role="alert"
          className="alert alert-error alert-soft bg-red-500 text-white mt-4"
        >
          <CircleX />
          <span>{error}</span>
        </div>
      )}
    </div>
  )
}
