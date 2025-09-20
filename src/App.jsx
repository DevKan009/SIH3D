import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import DinosaurViewer from './components/DinosaurViewer.jsx';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <DinosaurViewer />
    </>
  )
}

export default App
