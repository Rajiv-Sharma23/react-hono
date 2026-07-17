import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { hc } from 'hono/client'
import { useQuery } from '@tanstack/react-query'
import type { AppType } from '../../../server/src'
import { CircleX } from 'lucide-react'
import { authClient } from '#/lib/auth-client'
import { useEffect } from 'react'

const client = hc<AppType>('http://localhost:3000') as any

export const Route = createFileRoute('/todos')({
  component: RouteComponent,
})

function RouteComponent() {
  const navigate = useNavigate() // TanStack Router ka navigate hook
  const { data: session, isPending } = authClient.useSession()

  // Safe Client-side Redirection: Agar user already logged in nahi hai
  useEffect(() => {
    if (!session) {
      navigate({ to: '/signup' })
    }
  }, [session, navigate])

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ['todoList'],
    queryFn: async () => {
      const response = await client.api.todos.$get()
      if (!response.ok) {
        throw new Error('Failed to fetch todos')
      }
      return response.json()
    },
  })
  return (
    <div className="flex flex-col items-center justify-center">
      <h1 className="text-2xl mt-4 font-bold">Todos</h1>
      {isLoading && (
        <>
          {[1, 2, 3, 4, 5].map(() => (
            <div className="flex items-center justify-center mt-4 gap-2">
              <div className="skeleton h-6 w-6 rounded-full"></div>
              <div className="skeleton h-6 w-32"></div>
            </div>
          ))}
        </>
      )}
      {isError && (
        <div
          role="alert"
          className="alert alert-error alert-soft bg-red-500 text-white mt-4"
        >
          <CircleX />
          <span>{error.message}</span>
        </div>
      )}
      {data && (
        <ul className="mt-4 space-y-1">
          {data.map((todo: any) => (
            <li
              key={todo.id}
              className={`flex items-center space-x-2 ${todo.completed ? 'line-through ' : ''}`}
            >
              {todo.completed ? (
                <input
                  type="checkbox"
                  defaultChecked
                  className="checkbox checkbox-success checkbox-sm"
                />
              ) : (
                <input
                  type="checkbox"
                  className="checkbox checkbox-success checkbox-sm"
                />
              )}
              {todo.title} |
              <span className="ml-2 text-violet-400 ">{todo.description}</span>{' '}
              {/* {todo.completed ? (
                <span className="text-green-500">✓</span>
              ) : (
                <span className="text-red-500">✗</span>
              )} */}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default Route
