import { ThemeProvider } from "@/components/theme-provider"
import { ModeToggle } from "@/components/mode-toggle"
import { Button } from "@/components/ui/button"
import { useState } from 'react'
function App() {

  const [count, setCount] = useState(0)
  return (
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <ModeToggle></ModeToggle>
      <h1>muzi</h1>
      <div className="flex min-h-svh flex-col items-center justify-center" onClick={() => setCount((count) => count + 1)}>
        <Button>count</Button>
        {count}
      </div>
      
    </ThemeProvider>
  )
}

export default App


