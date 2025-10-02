import { createContext, useEffect, useState } from "react";
import axios from "axios";

const AuthCOntext = createContext();

export const AuthProvider = ({children}) =>{
    const [user, setUser] = useState(null);
    const[ loading, setLoading ] = useState(true);

    const fetchUser = async () => {
        try {
            const response = await axios.get("http://localhost:5000/api/auth/user",{
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            })
            if(!response.ok){
                console.log(response);
                return;
            }
            console.log(user);
            // setUser()
        } catch (error) {
            console.log(error);
        } finally{
            setLoading(false);
        }
    }

    const login = async (requestBody) =>{
        try {
            const response  = await axios.post("http://localhost:5000/api/auth/login", requestBody,{
                headers : {
                    'content-Type' : 'application/json'
                },
            })
            if(!response.ok){
                console.log("error throw error");
                return;
            }
            console.log("login  ",response);
        } catch (error) {
            console.log(error);
        } finally{

        }
    }

    const signUp = async (requestBody) =>{
        try {
            const response  = await axios.post("http://localhost:5000/api/auth/register", requestBody, {
                headers : {
                    'content-Type' : 'application/json'
                },
            })
            console.log("signup   ",response);
        } catch (error) {
            
        } finally {

        }
    }

    const logout = () => {
        localStorage.removeItem('token');
        setUser(null);
      };

    useEffect(()=>{
        const token = localStorage.getItem("token");
        
        if(!token){
            setLoading(false);
            return;
        }
        fetchUser();
    },[]);
    return(
        <AuthCOntext.Provider value={{ user, loading, login, signUp, logout }}>
            {children}
        </AuthCOntext.Provider>
    )
}

export default AuthCOntext;