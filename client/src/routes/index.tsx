  import { createFileRoute } from '@tanstack/react-router'

  export const Route = createFileRoute('/')({ component: App })

  function App() {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center">
        <h1>Hello, World!</h1>
      </div>
    )
  }
