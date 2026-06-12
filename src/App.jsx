import { useState } from 'react'
import { greet, add } from './utils'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const greeting = greet('Developer')

  return (
    <div className="app">
      <h1>Fresh Start</h1>
      <p>Clean slate ready to build.</p>
      <h2>{greeting}</h2>
      <p>Math test: 5 + 3 = {add(5, 3)}</p>
      <div>
        <button onClick={() => setCount(count + 1)}>Count: {count}</button>
        <button onClick={() => setCount(0)} style={{marginLeft: '10px'}}>Reset</button>
      </div>
    </div>
  )
}

export default App
