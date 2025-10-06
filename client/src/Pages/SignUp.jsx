import { useContext, useState } from "react"
import AuthCOntext from "../AuthContext";

const SignUp = () => {
  const{signUp} = useContext(AuthCOntext);
  const[signUpFormData , setSignUpFormData] = useState({
    name : "",
    email : "",
    password : ""
  });

  const handleSubmit = async (e) =>{
    e.preventDefault();
    try {
      await signUp(signUpFormData);
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <div>
      <form onSubmit={handleSubmit}>

        <div>
          <input type="text" value={signUpFormData.name} onChange={e => setSignUpFormData({...signUpFormData, name : e.target.value})} placeholder="Full Name" required />
        </div>
        <div>
          <input type="email" value={signUpFormData.email} onChange={e => setSignUpFormData({...signUpFormData, email : e.target.value})} placeholder="Email" required />
        </div>
        <div>
          <input type="password" value={signUpFormData.password} onChange={e => setSignUpFormData({...signUpFormData, password : e.target.value})} placeholder="Password" required />
        </div>

        <button type="submit">Sign up</button>
      </form>
    </div>
  )
}

export default SignUp
