import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import './index.css'

function App() {
  const [count, setCount] = useState(0)

  return (
      <>
        <section id="center" className="p-6">
          <div className="hero">
            <img src={String(heroImg)} className="base" width="170" height="179" alt="" />
            <img src={String(reactLogo)} className="framework" alt="React logo" />
            <img src={String(viteLogo)} className="vite" alt="Vite logo" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-blue-500">Get started</h1>
            <p>
              Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
            </p>
          </div>
          <button
              type="button"
              className="counter rounded bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700"
              onClick={() => setCount((count) => count + 1)}
          >
            Count is {count}
          </button>
        </section>
      </>
  )
}

export default App