import React from 'react'
import LoginForm from '../components/LoginForm'
import RegisterForm from '../components/RegisterForm'
import { useState } from 'react'

const AuthPage = () => {

    const [login, setLogin] = useState(true)

   return (
     <>
       <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 via-violet-100 to-purple-200">
          {/* 🔗 URL Shortener */}
        {login ? <LoginForm state={setLogin} /> : <RegisterForm state={setLogin} />}
    </div>
     </>
   )
}

export default AuthPage
