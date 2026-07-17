import { createFileRoute, useNavigate } from '@tanstack/react-router' 
import { CircleX, KeyRound, Mail, User } from 'lucide-react'
import { authClient } from '../lib/auth-client'
import { useState, useEffect } from 'react'

export const Route = createFileRoute('/signup')({
  component: RouteComponent,
})

function RouteComponent() {
  const navigate = useNavigate() // TanStack Router ka navigate hook
  const { data: session, isPending } = authClient.useSession()
  
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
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
    
    if (password !== confirmPassword) {
        setError('Passwords do not match')
        return
    }
    setError('')
    setLoading(true)

    try {
      // await lagana zaroori hai taaki error catch block mein pakda ja sake
      const { data, error: authError } = await authClient.signUp.email({
        name,
        email,
        password,
      })

      if (authError) {
        setError(authError.message || 'Signup failed.')
        return
      }

      // Sign up success hone ke baad manual page push (Agar hooks render track na karein)
      navigate({ to: '/todos' })
    //   console.log('Signup successful:', data)

    } catch (err) {
      setError('An unexpected error occurred.')
      console.error("Signup failed", err)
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
          Create an Account
        </div>
        <form className="flex flex-col gap-2 w-full " onSubmit={handleSubmit}>
          <label className="input validator">
            <User />
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              placeholder="Username"
              pattern="[A-Za-z][A-Za-z\-]*"
              minLength={3}
              maxLength={30}
              title="Only letters, numbers or dash"
              disabled={loading}
            />
          </label>
          <p className="validator-hint hidden">
            Username must be 3 to 30 characters, only letters, dash
          </p>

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
          
          <label className="input validator">
            <KeyRound />
            <input
              type="password"
              required
              placeholder="Confirm Password"
              minLength={8}
              title="Confirm password must match the password and be more than 8 characters"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
                disabled={loading}
            />
          </label>
          <p className="validator-hint hidden">Must be 8 characters</p>

          <div className="card-actions">
            <button className="btn btn-soft bg-pink-600 w-full" disabled={loading}>
              {loading ? (
                <>
                <span className='loading loading-spinner loading-sm text-white'></span>
                <span className='ml-2 text-white'> Creating acount ...</span>
                </>
              ) : ('Signup')}
            </button>
          </div>
        </form>
      </div>
      <p className="text-yellow-300">
        <a href="/signin">Already have an account? Login</a>
      </p>
      {error && (
        <div role="alert" className="alert alert-error alert-soft bg-red-500 text-white mt-4">
          <CircleX />
          <span>{error}</span>
        </div>
      )}  
    </div>
  )
}
