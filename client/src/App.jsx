import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import './App.css'
import { AuthProvider } from './AuthContext'
import Login from './Pages/Login'
import ProtectedRoute from './Components/ProtectedRoute'

function App() {

  return (
    <AuthProvider>
      <BrowserRouter>
        <nav style={{padding:"20px"}}>
          <Link to="/signup" style={{marginRight:"15px"}}>SignUp</Link>
          <Link to="/login" style={{marginRight:"15px"}}>LogIn</Link>
          <Link to="/dashboard" >DashBoard</Link>
        </nav>

        <Routes>
          {/* <Route path='signup' element={<SignUp/>}/> */}
          <Route path='login' element={<Login/>}/>
          <Route path='dashboard'
            element={
              <ProtectedRoute>
                {/* <Dashboard/> */}
              </ProtectedRoute>
            }
          />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}

export default App
