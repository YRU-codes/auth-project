import { createContext, useEffect, useState } from "react";
import axios from "axios";

const AuthCOntext = createContext();

export const AuthProvider = ({children}) =>{
    const [user, setUser] = useState(null);
    const[ loading, setLoading ] = useState(true);
    const fetchUser = async (token) => {
        try {
            const response = await axios.get("http://localhost:5000/api/auth/user",{
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            })
            if(response.status !== 200){
                console.log(response);
                return;
            }
            if(!localStorage.getItem("user")){
                localStorage.setItem("user", JSON.stringify(response.data.user));
            }
            setUser(response.data.user);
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
            console.log(response);
            if(response.status !== 200){
                console.log("error throw error");
                return;
            }
            localStorage.setItem("user",JSON.stringify(response.data.user));
            localStorage.setItem("token", response.data.token);
            setUser(response.data.user);
            return response;
        } catch (error) {
            console.log(error);
            return;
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
        fetchUser(token);
    },[]);
    return(
        <AuthCOntext.Provider value={{ user, loading, login, signUp, logout }}>
            {children}
        </AuthCOntext.Provider>
    )
}

export default AuthCOntext;