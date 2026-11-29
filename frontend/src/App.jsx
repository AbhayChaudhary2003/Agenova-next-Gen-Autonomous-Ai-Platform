import React from 'react'
import Home from './pages/Home'
import { useEffect } from 'react'
import getCurrentUser from './features/getCurrentUser'
const App = () => {
  useEffect(()=>{
    const getUser = async()=>{
      await getCurrentUser()
    }
    getUser()
  },[])
  return (
    <>
      <Home />
    </>
  )
}

export default App

