import {Routes,Route,BrowserRouter} from 'react-router'
import Login from './Features/Auth/pages/Login'
import Register from './Features/Auth/pages/Register'
import { AuthProvider } from './Features/Auth/auth.context'
import Protected from './Features/Auth/Components/Protected'
import Home from './Features/interview/pages/Home'
import Interview from './Features/interview/pages/Interview'
import { InterviewProvider } from './Features/interview/context'
function App() {
  
  return (
    <AuthProvider>
      <InterviewProvider>

    <BrowserRouter>
      <Routes>
        <Route element={<Protected/>}>
          <Route path='/' element={<Home/>} />
          <Route path='/interview/:interviewId' element={<Interview/>} />
        </Route>
        <Route path='/login' element={<Login/>} />
        <Route path='/register' element={<Register/>} />
      </Routes>
    </BrowserRouter>
    </InterviewProvider>
    </AuthProvider>
  )
}

export default App
