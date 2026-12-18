import { useState } from 'react'
import './App.css'

export default function App() {
  const [count, setCount] = useState(0)
  return (
    <div className="app">
      <h1>Cloud Computing Course Project</h1>
      <h2>Rehmat Ali - 24sp-044-cs</h2>
       <p>Version 2.0 - Updated by Jenkins CI/CD</p>
      <button onClick={() => setCount(count + 1)}>Clicks: {count}</button>
    </div>
  )
}