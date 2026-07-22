import React from 'react'
import { useAuth } from '../hooks/useAuth'
import { Navigate, Outlet } from 'react-router'

const Protected = () => {
    const {loading,user}=useAuth()
    if(loading)
        return (<main><h1>Loading...</h1></main>)

  return user ? <Outlet />:<Navigate to="/login" replace/>
}

export default Protected
