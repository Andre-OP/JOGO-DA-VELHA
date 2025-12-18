import { useState } from 'react'
import Profiles from './components/Profiles.jsx'
import FilterableProductTable from './components/FilterableProductTable.jsx'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [render, setrender] =useState(0)

  return (
    <>
      {render == 1 ? <FilterableProductTable render={render} setrender={setrender}/>:<Profiles render={render} setrender={setrender}/>}
    </>
  )
}

export default App
