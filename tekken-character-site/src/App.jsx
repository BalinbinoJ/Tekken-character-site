import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Poll from './poll.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    
    <>
      <Router>
        <Routes>
          <Route path="/" element={<Poll />} />
        </Routes>
      </Router>
    </>

    )
}

export default App
