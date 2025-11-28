 import React from 'react'
import UrlForm from '../components/UrlForm'
 
 const Homepage = () => {
   return (
     <>
       <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 via-violet-100 to-purple-200">
      <div className="bg-white/90 shadow-2xl rounded-3xl p-8 w-[380px] backdrop-blur-sm border border-purple-200">
        <h1 className="text-3xl font-extrabold text-center text-purple-600 mb-5 tracking-wide">
          🔗 URL Shortener
        </h1>
        <UrlForm />
      </div>
    </div>
     </>
   )
 }
 
 export default Homepage
 