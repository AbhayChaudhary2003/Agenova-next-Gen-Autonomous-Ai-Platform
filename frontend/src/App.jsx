import React from 'react'
import Home from './pages/Home'
import { useEffect } from 'react'
import getCurrentUser from './features/getCurrentUser'
import {setUserData} from './redux/userSlice'
import { useDispatch } from 'react-redux'
import { useState } from 'react'
const App = () => {
  const dispatch = useDispatch()
  const [isLoadingUser, setIsLoadingUser] = useState(true)

  useEffect(()=>{
    const getUser = async()=>{
      try {
        const data = await getCurrentUser()
        dispatch(setUserData(data))
      } finally {
        setIsLoadingUser(false)
      }
    }
    getUser()
  },[])
  return (
    <>
      <Home isLoadingUser={isLoadingUser} />
    </>
  )
}

export default App

