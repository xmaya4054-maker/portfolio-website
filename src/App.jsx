import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Work from './components/Work'

function App() {
  return (
    <div>
      <Routes>
<Route path='/' element={<Home/>}/>
<Route path='/yogi' element={<Work/>}/>
      </Routes>
    </div>
  )
}

export default App
