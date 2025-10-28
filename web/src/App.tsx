import { useState } from 'react'
import { Button } from "@/components/ui/button"

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1>muzi</h1>
      <div className="flex min-h-svh flex-col items-center justify-center" onClick={() => setCount((count) => count + 1)}>
        <Button>count is {count}</Button>
      </div>
    </>
  )
}

export default App
