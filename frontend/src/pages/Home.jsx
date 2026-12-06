
import { signInWithPopup } from 'firebase/auth'
import { auth, googleProvider } from '../../utils/firebase'
import api from '../../utils/axios'
import { useDispatch } from 'react-redux'
import { setUserData } from '../redux/userSlice'
import SideBar from '../components/SideBar'
import ChatArea from '../components/ChatArea'
import Artifact from '../components/Artifact'
const Home = ({ isLoadingUser }) => {
  const dispatch = useDispatch()

  const handleLogin = async (token) => {
    try {
      const { data } = await api.post("/api/auth/login", {
        token
      })

      return data.user

    } catch (error) {
      console.error("Backend login error:", error)
      throw error
    }
  }

  const googleLogin = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider)

      // Get Firebase ID token
      const token = await result.user.getIdToken()

      // Send token to backend
      const user = await handleLogin(token)
      dispatch(setUserData(user))

    } catch (error) {
      console.error("Google login error:", error)
    }
  }

  return (
    <div className='h-screen flex bg-gray-950 text-white overflow-hidden'>

<SideBar isLoadingUser={isLoadingUser} onLogin={googleLogin}/>
<ChatArea/>
<Artifact/>
    </div>
  )
}

export default Home



