import Home from './pages/Home'
import { useEffect, useState } from 'react'
import getCurrentUser from './features/getCurrentUser'
import { setUserData } from './redux/userSlice'
import { useDispatch } from 'react-redux'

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
  },[dispatch])
  return (
    <>
      <Home isLoadingUser={isLoadingUser} />
    </>
  )
}

export default App

