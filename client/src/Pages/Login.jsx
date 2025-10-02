import { useContext, useState } from "react"
import AuthCOntext from "../AuthContext"

const Login = () => {
    const[loginData, setLoginData] = useState({
        email : "",
        password : ""
    });
    const{login} = useContext(AuthCOntext);

    const handleSubmit = async (e) =>{
        e.preventDefault();
        try {
            await login(loginData);
        } catch (error) {
            
        }
    }
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <div>
            <input type="email" value={loginData.email} onChange={e => setLoginData({...loginData, email : e.target.value})} placeholder="Email" required />
        </div>
        <div>
            <input type="password" value={loginData.password} onChange={e => setLoginData({...loginData, password : e.target.value})} placeholder="Password" required />
        </div>
        <button type="submit">Log in</button>
      </form>
    </div>
  )
}

export default Login
