import { useEffect, useState } from 'react'

import './App.css'
import { Link , Routes, Route} from 'react-router-dom'
import { Home } from './pages/home'
import { NavBar } from './components/navbar'
import { Two } from './pages/two'
function App() {
  const [isDark, setIsDark] = useState(false)
  const items = [
    {label:"Home", link:"/"},
    {label:"About", link:"/Two"}
  ]
  useEffect(()=>{
    document.documentElement.classList.toggle("dark", isDark)
  },[isDark])
  return (
    <>
    <div className='bg-background w-screen h-screen min-h-screen transition-theme relative'>
      <div className='w-screen h-fit p-4 flex justify-center items-center'>
        <NavBar setDark={()=>{setIsDark(!isDark)}} items = {items}/>
      </div>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/Two" element={<Two/>}/>
      </Routes>
    </div>
    </>
  )
}

export default App
