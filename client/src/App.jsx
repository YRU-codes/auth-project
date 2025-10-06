import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import './App.css'
import AuthCOntext, { AuthProvider } from './AuthContext'
import Login from './Pages/Login'
import ProtectedRoute from './Components/ProtectedRoute'
import SignUp from './Pages/SignUp'
import Dashboard from './Pages/Dashboard'
import { useContext } from 'react'
import LoginSignup from './Pages/LogInSignUp'

function App() {
  const isLoggedIn = !!localStorage.getItem("token");
  return (
    <AuthProvider>
      <BrowserRouter>
        <nav style={{padding:"20px"}}>
          <Link to="/login" style={{marginRight:"20px"}}>Login</Link>
          <Link to="/dashboard" >DashBoard</Link>
        </nav>

        <Routes>
          <Route path='login' element={<LoginSignup/>}/>
          <Route path='dashboard'
            element={
              <ProtectedRoute>
                <Dashboard/>
              </ProtectedRoute>
            }
          />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}

export default App
