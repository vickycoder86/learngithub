import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Headers from './components/Headers'
import Footers from './components/Footers'
import TodoApp from './pages/TodoApp'

function App() {
 

  return (
    <>
      <Headers />
      <TodoApp/>
      <Footers />
    </>
  )
}

export default App
