import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="app">
      <h1>Fresh Start</h1>
      <p>Clean slate ready to build.</p>
      <div>
        <button onClick={() => setCount(count + 1)}>Count: {count}</button>
      </div>
    </div>
  )
}

export default App
