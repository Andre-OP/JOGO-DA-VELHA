import { useState } from 'react'
import Board from './Board.jsx'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Board></Board>
    </>
  )
}

export default App
