import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import StateBasics from './components/StateBasics'
import NavBar from './components/NavBar'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Test from './components/Test'
import Counter from './components/Counter'
import DataForm from './components/DataForm'
import FormData from './components/FormData'
import UserData from './components/UserData'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <BrowserRouter>
        <NavBar/>
        <Routes>
          <Route path="/" element={<StateBasics/>}></Route>
          <Route path="/t" element={<Test/>}></Route>
          <Route path="/c" element={<Counter/>}></Route>
          <Route path="/d" element={<DataForm/>}></Route>
          <Route path="/f" element={<FormData/>}></Route>
          <Route path="/u" element={<UserData/>}></Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
