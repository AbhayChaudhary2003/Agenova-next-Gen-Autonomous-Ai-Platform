
import React from 'react'
import { signInWithPopup } from 'firebase/auth'
import { auth, googleProvider } from '../../utils/firebase'
import api from '../../utils/axios'
import {FcGoogle} from 'react-icons/fc'
import { useDispatch, useSelector } from 'react-redux'
import { setUserData } from '../redux/userSlice'
const Home = ({ isLoadingUser }) => {
  const {userData} = useSelector(state=>state.user)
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

      console.log("Google User:", result.user)

    } catch (error) {
      console.error("Google login error:", error)
    }
  }

  return (
    <div className='h-screen flex bg-gray-700 text-white overflow-hidden'>
{!isLoadingUser && !userData && <div className ='fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm'>
            <div className ='w-[340px] bg-[#13151c] border-white/[0.08] rounded-2xl p-7 flex flex-col gap-5'>
                <div className='flex flex-col gap-1'>
                    <h2 className='text-[17px] font-semibold text-slate-100 tracking-tight'>Welcome to AgeNova AI</h2>
                    <p className='text-[13px] text-slate-500'>Please sign in to continue.</p>
                </div>
                <div>
                  <button className='w-full flex items-center justify-center gap-3 py-[11px] rounded-xl text-sm font medium text-white bg-linear-to-br from-indigo-500 to-violet-700 hover:from-indigo-400 hover:to-violet-600 active:from-indigo-600 active:to-violet-800 border border-indigo-500/30 shaow-lg shadow-indigo-500/20 hover:shadow-indigo-500/30 transition-all duration-150 cursor-pointer' onClick={googleLogin}>
                    <FcGoogle size={15} className="text-white"/>
                    Continue with Google
                  </button>
                </div>
            </div>
        </div>}

        


      
    </div>
  )
}

export default Home



