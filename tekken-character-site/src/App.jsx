import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="App">
      <h1>Who will win? 10 Kazuyas, or 1 Yujiro?</h1>
      <img src={heroImg} alt="Hero" />
      
    </div>
    

    )
}

export default App
